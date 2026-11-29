import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.PORT ?? 3000);
const ollamaUrl = (process.env.OLLAMA_URL ?? "http://localhost:11434").replace(/\/$/, "");
const html = await readFile(new URL("./index.html", import.meta.url));

const server = createServer(async (request, response) => {
  if (request.method === "GET" && (request.url === "/" || request.url === "/index.html")) {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(html);
    return;
  }

  if (request.method === "POST" && request.url === "/api/generate") {
    try {
      let body = "";
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 1_000_000) throw new Error("Request body is too large");
      }
      const payload = JSON.parse(body);
      const upstream = await fetch(`${ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const raw = await upstream.text();
      if (!raw.trim()) {
        throw new Error(`Ollama returned an empty response (HTTP ${upstream.status}). Check that Ollama is running and that OLLAMA_URL points to its base address.`);
      }

      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error(`Ollama returned non-JSON data (HTTP ${upstream.status}): ${raw.slice(0, 300)}`);
      }
      response.writeHead(upstream.status, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(data));
    } catch (error) {
      console.error("Ollama request failed:", error.message);
      response.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({ error: `Could not reach Ollama at ${ollamaUrl}: ${error.message}` }));
    }
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`hello-llm UI is ready at http://localhost:${port}`);
  console.log(`Using Ollama at ${ollamaUrl}`);
});

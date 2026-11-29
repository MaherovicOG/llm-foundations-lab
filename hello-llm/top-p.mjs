const model = process.env.OLLAMA_MODEL ?? "qwen3:8b";
const url = `${process.env.OLLAMA_URL ?? "http://localhost:11434"}/api/generate`;
const prompt = "Explain how rain forms in three short steps.";

for (const top_p of [0.3, 0.7, 1]) {
  const request = {
    model,
    prompt,
    stream: false,
    think: false,
    options: { temperature: 0.7, top_p, num_predict: 256 },
  };

  console.log(`\n--- top_p = ${top_p} ---`);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Ollama returned ${response.status}: ${await response.text()}`);
  }

  console.log(JSON.stringify(await response.json(), null, 2));
}

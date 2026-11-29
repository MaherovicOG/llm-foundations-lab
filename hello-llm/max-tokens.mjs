const model = process.env.OLLAMA_MODEL ?? "qwen3:8b";
const url = `${process.env.OLLAMA_URL ?? "http://localhost:11434"}/api/generate`;
const prompt = "Explain how rain forms in three short steps.";

for (const num_predict of [16, 64, 128]) {
  const request = {
    model,
    prompt,
    stream: false,
    think: false,
    options: { temperature: 0.7, top_p: 0.9, num_predict },
  };

  console.log(`\n--- num_predict (max tokens) = ${num_predict} ---`);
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

# hello-llm

Small Node.js scripts that call your local Ollama model directly and compare one generation setting at a time.

## Requirements

- Ollama installed and running
- The `qwen3:8b` model downloaded (`ollama pull qwen3:8b`)
- Node.js 18 or newer (no npm packages needed)

## Run one experiment

```bash
node temperature.mjs
node top-p.mjs
node max-tokens.mjs
```

Each script makes three requests using the same prompt, prints the setting for each request, then prints Ollama's full JSON response, including `prompt_eval_count` and `eval_count` token usage.

## Run all experiments

```bash
bash run-all.sh
```

The Bash script runs the temperature, top-p, and max-token experiments in order and prints a heading before each group. It stops if a request fails.

## Use the browser interface

Start the small local server:

```bash
node server.mjs
```

Open <http://localhost:3000>. Click a button to run one experiment, or **Run all experiments**. The page shows the prompt, each setting, the model answer, token counts, and an expandable raw JSON response. Keep this terminal open while using the page. The server forwards requests to Ollama, so the browser does not need direct access to Ollama.

If Ollama uses a different address, set `OLLAMA_URL` before starting the server. The model field in the page defaults to `qwen3:8b`.

## Values compared

- Temperature: `0`, `0.7`, `1.5`; `top_p` stays `0.9` and `num_predict` stays `256`.
- Top-p: `0.3`, `0.7`, `1`; temperature stays `0.7` and `num_predict` stays `256`.
- Max tokens (`num_predict`): `16`, `64`, `128`; temperature stays `0.7` and `top_p` stays `0.9`.

All scripts use the same prompt and send `think: false` so Qwen3 focuses on the answer text.

## Optional configuration

Defaults are model `qwen3:8b` and Ollama URL `http://localhost:11434`. Override either with environment variables:

```bash
OLLAMA_MODEL=qwen3:8b OLLAMA_URL=http://localhost:11434 node temperature.mjs
```

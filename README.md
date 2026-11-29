Stage 1 — Your first code (small scripts, about a week)
Now automate what you just did by hand. No frameworks yet — raw API calls only, so
nothing hides what's happening.
1. hello-llm — call the model API directly. Re-run the temperature/top-p/max-tokens
experiments from Stage 0 in code this time, and print the raw response including
token usage.
2. token-playground — count tokens for different inputs (the provider's tokenizer or a
library), see what happens when you exceed the context window, compare cost
between two model sizes for the same prompt.
3. structured-output — force the model to return JSON matching a schema (e.g.
extract name/date/amount from a messy invoice-like text), validate it with Zod or Ajv,
handle the case where it doesn't validate.
4. mini-embeddings — embed 5–10 sentences, compute cosine similarity yourself (plain
arrays, no vector DB), find the most similar pair.
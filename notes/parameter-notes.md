Steps to Complete Stage 0

1. Create a GitHub repository named llm-foundations-lab.
2. Add a README.md containing the text above.
3. Create a notes/ folder with two files: parameter-notes.md and experiment-log.md.
4. Run a local model through Ollama and record its name and version. Use the same model for all experiments whenever possible.
5. Test each setting on its own. For example, compare temperature values of 0, 0.7, and 1.5 using the same prompt, and record your observations.
6. Test top-p and top-k separately; don’t change both in the same experiment.
7. Lower the output limit (max tokens) to see how the response gets cut off when it reaches the limit.
8. Try system prompts, user prompts, and previous assistant messages. Then test a long conversation to observe the effect of the context window.
9. Try a clear stop sequence. Also check which repetition settings the model or runtime supports. Write not supported if you can’t find an equivalent setting, rather than treating different settings as identical.
10. For each concept, write one sentence explaining it in your own words and one observation from your experiment. Then mark completed tasks in the README.
11. Make sure the steps for repeating the experiments are clear, then publish the repository.
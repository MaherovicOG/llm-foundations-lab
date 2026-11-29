# LLM Foundations Lab — Stage 0

A hands-on exploration of how Large Language Models (LLMs) respond to prompts and generation settings.

This repository contains experiment notes, observations, and prompt examples from testing LLM concepts with a local model.

## Goal

Understand the basic behavior of an LLM by changing one setting at a time, observing the results, and recording what changed.

This is a learning and documentation repository. It does not contain a production application or a trained model.

## Topics explored

- Next-token prediction
- Temperature
- Top-p and top-k
- Maximum output tokens
- System, user, and assistant messages
- Context windows
- Stop sequences
- Repetition penalties
- Frequency and presence penalties, when supported by the selected runtime

## Experiment method

For each experiment:

1. Keep the model and prompt the same.
2. Change one parameter at a time.
3. Record the parameter value and output.
4. Note what changed in your own words.
5. Record unsupported settings instead of assuming they work.

Results can vary between models and runtimes. The model and runtime used for each experiment are recorded in the notes.

## Repository structure

```text
.
├── README.md
└── notes/
    ├── parameter-notes.md
    └── experiment-log.md
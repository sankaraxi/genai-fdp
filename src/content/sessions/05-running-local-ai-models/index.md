---
title: "Running Local AI Models"
order: 5
summary: "Run a language model on your own laptop with Ollama and LM Studio, and understand when that is useful."
objectives:
  - "By the end you can explain what it means to run a model locally and name two benefits and two limits."
  - "By the end you can download and chat with a small model using Ollama in a terminal."
  - "By the end you can download and chat with a model using the LM Studio app."
topics:
  - "Running models locally"
  - "Ollama"
  - "LM Studio"
hands_on: true
speaker: resource-person-2
prerequisites: ["1"]
---

## Local model tools and guides

Run large language models (LLMs) on your own computer: private, offline-capable, and free of per-token costs.

Open the guide you need from the tables below.

### Guides

#### Tools

| # | Guide | What it covers | Best for |
|---|-------|----------------|----------|
| 1 | [Ollama](ollama/) | CLI and background service for running models with one command; includes a document chatbot (RAG) demo | Developers, scripting, APIs |
| 2 | [LM Studio](lm-studio/) | Desktop app with model browser, chat and local server; includes a structured data extraction demo | Beginners who want a visual app |
| 3 | [Open WebUI](open-webui/) | Self-hosted, ChatGPT-style web interface for Ollama or any OpenAI-compatible server | Teams, document chat, multi-user |
| 4 | [llama.cpp](llama-cpp/) | The C/C++ inference engine behind many tools | Maximum control and performance |
| 5 | [Jan AI](jan-ai/) | Open-source desktop app, an offline ChatGPT alternative | Privacy-focused users |

#### Models

| # | Guide | What it covers |
|---|-------|----------------|
| 6 | [Choosing a Model](choosing-models/) | Where to get free, paid and pretrained models, and how to choose the right one |

### Key Concepts

| Concept | Meaning |
|---------|---------|
| **LLM** | Large language model: a neural network trained to understand and generate text |
| **Local inference** | Running a model on your own hardware instead of a remote server |
| **Open-weight model** | A model whose trained weights are published for download; each has its own license |
| **Pretrained model** | A model already trained on large datasets, ready to use or fine-tune |
| **Base vs instruct** | Base models predict text; instruct models are trained to follow instructions and are best for chat |
| **Parameters (7B, 70B)** | The model's size in billions of learned values; larger is usually more capable and needs more memory |
| **Quantization (Q4, Q8)** | Compressing weights to use less memory; lower numbers are smaller and faster with slightly lower quality |
| **GGUF** | The common file format for quantized local models, used by llama.cpp, Ollama, LM Studio and Jan |
| **Context window** | How much text the model can consider at once; larger windows use more memory |
| **Tokens** | Pieces of text the model reads and writes; about 0.75 English words each |
| **Embeddings** | Numeric representations of text used for search and retrieval |
| **RAG** | Retrieval-Augmented Generation: finding relevant passages in your documents and giving them to the model as context |
| **OpenAI-compatible API** | A common API format that most tools expose, so existing client code works by changing the base URL |
| **VRAM vs RAM** | GPU memory versus system memory; the model must fit in one or the other to run well |

### Notes

- Commands, menus, prices and model names change between versions. Confirm details in each tool's official documentation.
- Respect each model's license before commercial use.

---
title: "Choosing a Model"
session_label: "Local AI models"
---

This guide explains where to get free and paid models, where pretrained models come from, and how to choose the right one for your task and hardware. It applies to every tool in Session 5: [Ollama](../../05-running-local-ai-models/ollama/), [LM Studio](../../05-running-local-ai-models/lm-studio/), [Open WebUI](../../05-running-local-ai-models/open-webui/), [llama.cpp](../../05-running-local-ai-models/llama-cpp/) and [Jan AI](../../05-running-local-ai-models/jan-ai/).

## 1. Overview: The Decision in Five Steps

```
1. Define the task        chat, coding, summarizing, extraction, embeddings, vision
2. Check your hardware    how much RAM / VRAM can the model use?
3. Pick a family and size shortlist 2 to 3 candidates that fit
4. Check the license      personal, research or commercial use allowed?
5. Test on your own data  keep the model that performs best on your real prompts
```

If no local model is good enough for the task, or your hardware is too small, move to a paid hosted model (section 3).

## 2. Where to Get Free Models

Free here means open-weight models you download and run on your own hardware at no per-token cost. Each model still has its own license.

| Source | What you find there | Link |
|--------|--------------------|------|
| **Hugging Face Hub** | The largest collection of open models in many formats; filter by task, size, license | https://huggingface.co/models |
| **Hugging Face, GGUF only** | Models ready for llama.cpp, Ollama, LM Studio and Jan | https://huggingface.co/models?library=gguf |
| **Ollama Library** | Curated, ready-to-run models with size tags (`ollama pull <name>:<tag>`) | https://ollama.com/library |
| **LM Studio Model Catalog** | Models supported by LM Studio; also in the app's Discover tab | https://lmstudio.ai/models |
| **Jan Hub** | Catalog inside the Jan app (open Hub in the sidebar); website for downloads and docs | https://jan.ai |
| **Kaggle Models** | Models from major labs, including Google; may require accepting terms | https://www.kaggle.com/models |
| **ModelScope** | Qwen and other models from China-based labs and the community | https://modelscope.cn/models |

### Direct links to model creators

Official pages are the best place to read the model card and license.

| Creator | Models | Link |
|---------|--------|------|
| Meta | Llama | https://www.llama.com |
| Alibaba (Qwen) | Qwen, Qwen-Coder, Qwen-VL | https://huggingface.co/Qwen |
| Google | Gemma | https://ai.google.dev/gemma |
| Mistral AI | Mistral and related models | https://huggingface.co/mistralai |
| Microsoft | Phi | https://huggingface.co/microsoft |
| DeepSeek | DeepSeek-R1 and distills | https://huggingface.co/deepseek-ai |
| OpenAI | gpt-oss 20B and 120B | https://huggingface.co/openai/gpt-oss-20b |

### Trusted GGUF uploaders on Hugging Face

If a model is published only in its original format, these community accounts commonly publish ready-to-run GGUF versions. Always confirm the account name and read the model card.

| Uploader | Link |
|----------|------|
| Unsloth | https://huggingface.co/unsloth |
| bartowski | https://huggingface.co/bartowski |
| LM Studio Community | https://huggingface.co/lmstudio-community |
| Jan | https://huggingface.co/janhq |

Model generations change quickly (for example, newer Qwen and Gemma releases appear in the catalogs above). Browse the catalogs to see what is current before choosing a model.

### Common free model families

| Family | Typical sizes | Good for | License type |
|--------|---------------|---------|--------------|
| Llama (Meta) | 1B to 70B+ | General chat, assistants | Community license |
| Qwen (Alibaba) | 0.5B to 72B | General, coding, multilingual | Mostly Apache 2.0 |
| Gemma (Google) | 1B to 27B | General, small devices | Gemma terms of use |
| Mistral | 7B and up | General, coding | Varies (Apache 2.0 for several) |
| Phi (Microsoft) | 3B to 14B | Small, efficient models | MIT |
| DeepSeek-R1 distills | 1.5B to 70B | Step-by-step reasoning | MIT |
| gpt-oss (OpenAI) | 20B, 120B | Reasoning, general | Apache 2.0 |

### Specialist model types

| Need | Look for | Examples to search |
|------|----------|--------------------|
| Coding | Models with "coder" or "code" in the name | `qwen2.5-coder`, Codestral-type models |
| Embeddings (search, RAG) | Embedding models, not chat models | `nomic-embed-text`, `bge`, `mxbai-embed` |
| Images as input (vision) | Models labeled "vision", "VL" or multimodal | `llava`, Qwen-VL, Gemma vision variants |
| Reasoning / math | "Reasoning" or "R1" style models | DeepSeek-R1 distills, gpt-oss |
| Tiny / fast | 1B to 3B models | Llama 3.2 1B/3B, Gemma small, Phi |

### How to download in each tool

| Tool | Command or location |
|------|---------------------|
| Ollama | `ollama pull qwen2.5:7b` |
| LM Studio | Discover tab, or `lms get <model>` |
| Jan | Hub tab |
| llama.cpp | `llama-cli -hf <user>/<repo>` or download a `.gguf` and use `-m` |
| Open WebUI | Uses whatever your backend (Ollama, LM Studio, llama-server) provides |

## 3. Where to Get Paid Models

Paid models run on someone else's servers. You send a request over the internet and pay per use. They are typically larger and stronger than what fits on a personal computer.

### Options

| Option | Examples | How you pay | When it makes sense |
|--------|----------|-------------|---------------------|
| **Frontier model APIs** | Anthropic (Claude), OpenAI, Google (Gemini) | Per token, billed by the provider | Hardest tasks, best quality, long context |
| **Open-model hosting providers** | Together AI, Fireworks, Groq, Mistral API, DeepInfra | Per token | Run large open models without owning a GPU |
| **Model aggregators** | OpenRouter | Per token, one account for many models | Compare and switch between providers easily |
| **Ollama cloud models** | Ollama pay-as-you-go, Pro, Max plans | Subscription and per-token credits | Keep the Ollama workflow with models too big for your machine |
| **Rented GPUs** | RunPod, Lambda, Vast.ai, major cloud providers | Hourly | Run any open model yourself on a rented GPU |
| **Chat subscriptions** | Claude, ChatGPT, Gemini apps | Monthly fee | Using AI directly in an app (not an API for your own code) |

Several providers offer limited free tiers for testing. Limits and prices change frequently, so check each provider's pricing page.

### Using paid models inside local tools

Most tools in this folder accept any OpenAI-compatible endpoint:

- **Open WebUI**: Admin Settings, Connections, add the provider URL and API key.
- **Jan AI**: Settings, add a cloud provider and API key.
- **Custom scripts**: change `base_url` and `api_key` in the OpenAI client.

```python
from openai import OpenAI

# Local (LM Studio)
client = OpenAI(base_url="http://localhost:1234/v1", api_key="lm-studio")

# Hosted provider: only the URL, key and model name change
# client = OpenAI(base_url="https://<provider-url>/v1", api_key="YOUR_KEY")
```

Keep API keys in environment variables, never in files you share.

### Cost estimation

```
monthly cost = (input tokens + output tokens) / 1,000,000 x price per million tokens
```

Rough scale: 1 token is about 0.75 English words, so 1 million tokens is roughly 750,000 words.

### Local versus paid

| Factor | Local (free models) | Paid (hosted models) |
|--------|--------------------|---------------------|
| Cost | Hardware and electricity only | Per use or subscription |
| Privacy | Data stays on your machine | Data is sent to the provider |
| Quality ceiling | Limited by your hardware | Highest available |
| Speed | Depends on your hardware | Usually fast and consistent |
| Offline use | Yes | No |
| Setup effort | Download and run | API key |

A practical approach: use local models for private, routine and high-volume work, and a paid model for the few tasks that need the best quality.

### Software cost by tool

| Tool | License | Free usage | Optional paid usage |
|------|---------|-----------|---------------------|
| Ollama | Open source | Unlimited local models | Cloud model plans |
| LM Studio | Proprietary, free for home and work | Full app and local models | Enterprise features, optional hosted inference |
| Open WebUI | BSD-3-Clause with branding clause | Self-hosted, all standard features | Enterprise license for rebranding and support |
| llama.cpp | MIT | Unlimited | None |
| Jan AI | Apache 2.0 | Full app and local models | None (only third-party API costs) |

## 4. Pretrained Models

A **pretrained model** has already been trained on large amounts of data, so you can use it directly without training from scratch.

### Types of pretrained models

| Type | Description | Typical use |
|------|-------------|-------------|
| **Base** | Trained to predict text; does not follow instructions well | Fine-tuning, research, text completion |
| **Instruct / Chat** | Base model further trained to follow instructions | Chat, assistants, most local use |
| **Fine-tuned (specialized)** | Instruct model adapted for a domain (code, medical, a language) | Specific tasks |
| **Quantized** | Compressed version (for example Q4) of any of the above | Running on limited hardware |

For everyday local use, choose the **instruct** version. Names usually include `instruct`, `it` or `chat`.

### Where to get pretrained models

| Source | Best for |
|--------|----------|
| **Hugging Face Hub** | Almost everything: weights, GGUF conversions, model cards, datasets |
| **Kaggle Models** | Models from large labs, with notebooks |
| **ModelScope** | Qwen and other models from China-based labs |
| **PyTorch Hub / TensorFlow models** | Research and classic vision/audio models |
| **ONNX Model Zoo** | Models in ONNX format for cross-platform runtimes |
| **Official GitHub repositories** | Original research releases |

### File formats

| Format | Used by | Notes |
|--------|---------|-------|
| **GGUF** | llama.cpp, Ollama, LM Studio, Jan | Standard format for local quantized models |
| **MLX** | LM Studio on Apple Silicon | Optimized for Macs |
| **Safetensors** | Hugging Face Transformers, vLLM | Original full-precision weights; safe format |
| **ONNX** | ONNX Runtime | Cross-platform deployment |
| **PyTorch `.bin` / pickle** | Older releases | Prefer safetensors; pickle files can execute code when loaded |

### Using a pretrained model that is not available as GGUF

1. Download the original weights from Hugging Face.
2. Convert to GGUF with llama.cpp:

```bash
python convert_hf_to_gguf.py ./path/to/model --outfile model-f16.gguf
```

3. Quantize it:

```bash
llama-quantize model-f16.gguf model-q4_k_m.gguf Q4_K_M
```

4. Run it with `llama-cli -m model-q4_k_m.gguf`, or import it into Ollama using `FROM ./model-q4_k_m.gguf` in a Modelfile.

### Safe downloading

- Prefer official publishers or well-known community uploaders; check the account name.
- Read the model card for intended use, limits and license.
- Prefer safetensors and GGUF over pickle-based formats.
- Compare file size with what the card says; avoid unexplained files.

## 5. How to Choose a Model

### Step 1: Match the task

| Task | Suggested starting point |
|------|--------------------------|
| General chat and writing | 7B to 8B instruct model (Llama, Qwen, Gemma, Mistral) |
| Coding | Coder-specific model (for example Qwen2.5-Coder) |
| Summarizing and extraction | 3B to 8B instruct model with enough context length |
| Reasoning and math | Reasoning-tuned model (DeepSeek-R1 distill, gpt-oss) |
| Document search (RAG) | Embedding model plus a chat model |
| Images as input | Vision-capable model |
| Low-power device | 1B to 3B model, Q4 quantization |

### Step 2: Fit your hardware

Estimate memory: **parameters (billions) x bits per weight / 8, plus about 20 percent** for overhead and context.

| Model size | Approx. memory at Q4 | Typical hardware |
|-----------|----------------------|------------------|
| 1B to 3B | 2 to 4 GB | Any modern laptop, no GPU needed |
| 7B to 8B | 5 to 8 GB | 16 GB laptop, 8 GB GPU |
| 13B to 14B | 9 to 12 GB | 16 to 32 GB RAM, 12 GB GPU |
| 30B to 34B | 20 to 24 GB | 32 GB+ RAM, 24 GB GPU |
| 70B | 40 to 48 GB | 64 GB RAM, Apple Silicon with large unified memory, or multi-GPU |

- The model must fit in RAM or VRAM. If it spills over, speed drops sharply.
- A longer context window needs more memory.
- Apple Silicon uses unified memory, so total RAM is the limit.

### Step 3: Choose a quantization

| Level | Size and speed | Quality | Use when |
|-------|---------------|---------|----------|
| Q2 to Q3 | Smallest | Noticeably lower | Very tight memory only |
| **Q4_K_M** | Small | Good balance | Default choice |
| Q5 to Q6 | Medium | Very close to original | Extra memory available |
| Q8 | Large | Near original | Quality-critical work |
| F16 | Largest | Original | Conversion and research |

A larger model at Q4 usually beats a smaller model at Q8 on the same memory budget.

### Step 4: Check the practical details

| Factor | What to check |
|--------|---------------|
| **License** | Commercial use allowed? Attribution or user-count limits? |
| **Context length** | Long enough for your documents and conversations? |
| **Language support** | Does it support the languages you need? |
| **Features** | Tool calling, structured output, vision, reasoning if required |
| **Recency** | Newer releases often outperform older models of the same size |
| **Community** | Active use means better tooling and troubleshooting help |

### Step 5: Use benchmarks carefully

Public leaderboards (for example LMArena, Open LLM style leaderboards on Hugging Face, and independent comparison sites) help build a shortlist. They have limits: models can be tuned toward benchmarks, and a score may not reflect your task. Treat them as a starting point.

### Step 6: Test on your own tasks

Create a small test set and run every candidate through it:

1. Write 10 prompts that represent your real work, with the expected answer or a pass/fail rule.
2. Run each candidate model on all 10.
3. Record quality, speed (tokens per second) and memory use.
4. Choose the smallest model that passes.

| Prompt | Model A | Model B | Model C |
|--------|---------|---------|---------|
| Test 1 | Pass / Fail | Pass / Fail | Pass / Fail |
| Tokens per second | | | |
| Memory used | | | |

### Quick recommendations

| Situation | Suggestion |
|-----------|------------|
| First time, 8 to 16 GB laptop | A 3B to 8B instruct model at Q4_K_M |
| Coding help | A coder model at 7B or larger |
| 24 GB GPU | A 14B to 32B model at Q4 |
| Cannot run big models but need top quality | Paid hosted model for hard tasks, local for the rest |
| Sensitive data | Local models only |

## Try It Yourself: Hands-On Exercises

- [ ] **Browse sources**: open the Hugging Face Hub and the Ollama Library and find two instruct models under 8B parameters. Note their licenses.
- [ ] **Estimate memory**: for each model you found, calculate approximate memory at Q4 and decide if it fits your computer.
- [ ] **Compare quantizations**: download the same model at Q4 and Q8 in LM Studio or Ollama and compare speed and answer quality.
- [ ] **Build a test set**: write 10 prompts for your own use case and score three models on them.
- [ ] **Try a paid model**: create an account with one hosted provider, run the same 10 prompts, and compare quality and cost against your local winner.
- [ ] **Read a model card**: pick one model and write down its intended use, limits, context length and license terms.

## Notes

Model names, rankings, prices and licenses change often. Treat the examples here as starting points and confirm current details on each provider's or model's official page before committing to a choice.

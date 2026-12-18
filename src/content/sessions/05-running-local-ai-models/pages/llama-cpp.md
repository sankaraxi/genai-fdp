---
title: "llama.cpp"
session_label: "Local AI models"
---

llama.cpp is the high-performance C/C++ inference engine behind many local-AI tools. It runs GGUF models on CPU and on GPUs (CUDA, Metal, Vulkan, ROCm and more). Repo: https://github.com/ggml-org/llama.cpp

## 1. Install

### Option A: package managers (easiest)

```bash
# macOS / Linux (Homebrew)
brew install llama.cpp

# Windows
winget install llama.cpp
```

### Option B: prebuilt binaries
Download from the repo's **Releases** page (choose the build for your OS and GPU).

### Option C: build from source

```bash
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp

# CPU (and Metal automatically on Apple Silicon)
cmake -B build
cmake --build build --config Release -j

# NVIDIA GPU
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j
```

Other backends (Vulkan, HIP/ROCm, SYCL) use similar `-DGGML_*` flags; see the build docs. Binaries land in `build/bin/`.

Verify:

```bash
llama-cli --version
```

## 2. Get a model

llama.cpp can download GGUF models directly from Hugging Face:

```bash
llama-cli -hf ggml-org/gemma-3-1b-it-GGUF
```

Or download a `.gguf` file manually and use `-m path/to/model.gguf`.

## 3. Basic usage: `llama-cli`

```bash
# interactive chat using a Hugging Face model
llama-cli -hf ggml-org/gemma-3-1b-it-GGUF

# local file, one-off prompt
llama-cli -m ./models/model.gguf -p "Explain gravity in one paragraph." -n 200

# conversation mode with a system prompt
llama-cli -m ./models/model.gguf -cnv -sys "You are a helpful assistant."
```

### Important flags

| Flag | Meaning |
|------|---------|
| `-m` | path to GGUF file |
| `-hf user/repo` | download from Hugging Face |
| `-c 4096` | context size in tokens |
| `-ngl 99` | number of layers to offload to GPU (use a high number to offload all) |
| `-t 8` | CPU threads |
| `-n 256` | max tokens to generate |
| `--temp 0.7` | temperature |
| `-cnv` | conversation mode |

Run `llama-cli --help` for the full list (flags evolve between versions).

## 4. Demo: run a server (`llama-server`)

```bash
llama-server -hf ggml-org/gemma-3-1b-it-GGUF --port 8080 -c 4096 -ngl 99
```

- Open **http://localhost:8080** for a built-in web chat UI.
- OpenAI-compatible API at `http://localhost:8080/v1`.

```bash
curl http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [{"role": "user", "content": "Write a limerick about GPUs."}]
  }'
```

Python:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8080/v1", api_key="none")
r = client.chat.completions.create(
    model="local",
    messages=[{"role": "user", "content": "List 3 uses of local LLMs."}],
)
print(r.choices[0].message.content)
```

To allow other devices: add `--host 0.0.0.0` (only on trusted networks).

## 5. Other included tools

| Tool | Purpose |
|------|---------|
| `llama-bench` | Benchmark tokens/second for a model and settings |
| `llama-quantize` | Convert a GGUF to a smaller quantization (e.g. Q4_K_M) |
| `convert_hf_to_gguf.py` | Convert a Hugging Face model into GGUF |
| `llama-perplexity` | Measure model quality |

Quantize example:

```bash
llama-quantize ./model-f16.gguf ./model-q4_k_m.gguf Q4_K_M
```

Benchmark example:

```bash
llama-bench -m ./models/model.gguf -ngl 99
```

## Try It Yourself: Hands-On Exercises

- [ ] **Install and run**: get `llama-cli` working and chat with a 1B model.
- [ ] **Tune GPU offload**: run `llama-bench` with `-ngl 0` vs `-ngl 99` and record tokens/sec.
- [ ] **Context experiment**: compare memory use at `-c 2048` vs `-c 8192`.
- [ ] **Server mode**: start `llama-server`, chat in the browser, then call it with curl.
- [ ] **Connect a UI**: add `http://localhost:8080/v1` as a connection in [Open WebUI](../open-webui/).
- [ ] **Quantize (bonus)**: if you have an F16 GGUF, create a Q4_K_M version and compare file size and speed.

## Pricing and Models

### Free usage
- llama.cpp is free, open-source software (MIT license) with no usage limits or paid tiers.
- Models are free to download from Hugging Face in GGUF format, for example Llama, Qwen, Gemma, Mistral, Phi and gpt-oss variants. Each model has its own license, so check it before commercial use.
- Your only costs are hardware, electricity and bandwidth.

### Paid usage (optional)
- llama.cpp has no paid plan.
- Costs arise only if you rent compute to run it, such as a cloud GPU server billed hourly by the provider, or if you choose a commercial support arrangement from a third party.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Out of memory | Smaller model or quant, lower `-c`, lower `-ngl` |
| GPU not used | Build with the right backend flag (e.g. `-DGGML_CUDA=ON`); check `-ngl` |
| Slow on CPU | Set `-t` to your physical core count; use a smaller quant |
| Flag not recognized | Version differences; check `--help` |

**Related:** [Ollama](../ollama/) and [LM Studio](../lm-studio/) wrap this kind of engine in friendlier tooling.

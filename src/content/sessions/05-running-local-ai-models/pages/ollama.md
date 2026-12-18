---
title: "Ollama"
session_label: "Local AI models"
---

Ollama runs models as a background service and gives you a simple CLI plus a local REST API. Website: https://ollama.com

## 1. Install

| OS | How |
|----|-----|
| macOS / Windows | Download the installer from https://ollama.com/download |
| Linux | `curl -fsSL https://ollama.com/install.sh \| sh` |
| Docker | `docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama` |

Verify:

```bash
ollama --version
```

The service listens on `http://localhost:11434`.

## 2. Basic usage

```bash
ollama run llama3.2          # download (first time) and chat
ollama pull qwen2.5:7b       # download only
ollama list                  # installed models
ollama ps                    # models currently loaded in memory
ollama show llama3.2         # model details
ollama stop llama3.2         # unload from memory
ollama rm llama3.2           # delete model
ollama serve                 # start server manually (if not already running)
```

Inside a chat session:

| Command | Action |
|---------|--------|
| `/?` | help |
| `/set parameter temperature 0.2` | change a setting |
| `/show info` | show model info |
| `/bye` | exit |

Pick sizes with tags: `llama3.2:1b`, `llama3.2:3b`, `qwen2.5:7b`, etc. Smaller tag = less RAM.

## 3. Demo: your first chat

```bash
$ ollama run llama3.2
>>> Give me 3 ideas for a weekend project using a Raspberry Pi.
```

One-shot (non-interactive):

```bash
ollama run llama3.2 "Explain DNS in two sentences."
```

Pipe a file in:

```bash
cat notes.txt | ollama run llama3.2 "Summarize this text:"
```

## 4. Demo: use the API

**curl:**

```bash
curl http://localhost:11434/api/generate -d '{
  "model": "llama3.2",
  "prompt": "Why is the sky blue?",
  "stream": false
}'
```

**Chat endpoint:**

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.2",
  "messages": [{"role": "user", "content": "Hello!"}],
  "stream": false
}'
```

**OpenAI-compatible (Python):**

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # key is ignored
resp = client.chat.completions.create(
    model="llama3.2",
    messages=[{"role": "user", "content": "Write a haiku about local AI."}],
)
print(resp.choices[0].message.content)
```

## 5. Custom model with a Modelfile

Create a file named `Modelfile`:

```
FROM llama3.2
PARAMETER temperature 0.3
SYSTEM """You are a concise coding assistant. Answer with short code examples."""
```

Build and run:

```bash
ollama create code-helper -f Modelfile
ollama run code-helper
```

## 6. Other useful things

- **Embeddings** (for search/RAG): `ollama pull nomic-embed-text`, then call `/api/embed`.
- **Vision models**: pull a multimodal model (e.g. `llava`) and pass an image path in the prompt.
- **Environment variables**: `OLLAMA_HOST` (bind address), `OLLAMA_MODELS` (model storage path), `OLLAMA_KEEP_ALIVE` (how long a model stays loaded).
- Import your own GGUF using `FROM ./model.gguf` in a Modelfile.

## 7. Demo: RAG Chatbot (Chat with Your Documents)

Retrieval-Augmented Generation (RAG) lets a model answer questions about your own files. The model never needs to be retrained: relevant passages are found first, then passed to the model as context.

### How it works

```
Documents --> split into chunks --> embed each chunk (nomic-embed-text) --> vector index (in memory)
                                                                                   |
Question --> embed question --> find top matching chunks <-------------------------+
                                        |
                       prompt = instructions + matching chunks + question
                                        |
                              llama3.2 generates the answer (with sources)
```

Everything runs locally through Ollama. No data leaves your machine.

### Setup

```bash
# 1. Models: one to chat, one to create embeddings
ollama pull llama3.2
ollama pull nomic-embed-text

# 2. Python packages
pip install requests numpy pypdf

# 3. Project layout
ollama-rag-demo/
  rag_chat.py        # the script below
  requirements.txt
  docs/              # put your .txt, .md and .pdf files here
```

### Run

```bash
cd ollama-rag-demo
python rag_chat.py                     # uses ./docs
python rag_chat.py --docs ~/my-notes   # use another folder
python rag_chat.py --chat-model qwen2.5:7b --top-k 6
```

### Sample session

The folder contains a short sample employee handbook (`docs/sample.txt`).

```
Embedding 1 chunks with nomic-embed-text ...
Ready: 1 chunks indexed. Type a question, or 'exit' to quit.

You: How many days of annual leave do I get?
Bot: Full-time employees receive 24 days of paid annual leave per year, and up to 5 unused days can be carried over.
Sources: sample.txt

You: What is the capital of France?
Bot: I could not find that in the documents.
Sources: sample.txt
```

The second answer shows the intended behavior: when the documents do not contain the answer, the bot says so instead of guessing. (Exact wording varies by model.)

### Full script: `rag_chat.py`

```python
#!/usr/bin/env python3
"""Minimal local RAG chatbot using Ollama.

Loads .txt, .md and .pdf files from a folder, splits them into chunks,
embeds the chunks with an Ollama embedding model, and answers questions
using only the most relevant chunks.
"""
import argparse
import hashlib
import json
import pathlib
import sys

import numpy as np
import requests

OLLAMA = "http://localhost:11434"

def read_file(path: pathlib.Path) -> str:
    if path.suffix.lower() == ".pdf":
        from pypdf import PdfReader  # pip install pypdf
        return "\n".join(page.extract_text() or "" for page in PdfReader(str(path)).pages)
    return path.read_text(encoding="utf-8", errors="ignore")

def chunk_text(text: str, size: int = 800, overlap: int = 150):
    words, chunks, current = text.split(), [], ""
    for w in words:
        if len(current) + len(w) + 1 > size and current:
            chunks.append(current)
            current = current[-overlap:].split(" ", 1)[-1] + " " + w
        else:
            current = (current + " " + w).strip()
    if current:
        chunks.append(current)
    return chunks

def embed(texts, model):
    vectors = []
    for i in range(0, len(texts), 32):
        r = requests.post(f"{OLLAMA}/api/embed",
                          json={"model": model, "input": texts[i:i + 32]}, timeout=300)
        r.raise_for_status()
        vectors.extend(r.json()["embeddings"])
    m = np.array(vectors, dtype=np.float32)
    return m / np.linalg.norm(m, axis=1, keepdims=True)

def build_index(folder, embed_model):
    chunks = []  # (source, text)
    for p in sorted(pathlib.Path(folder).rglob("*")):
        if p.suffix.lower() in {".txt", ".md", ".pdf"}:
            chunks += [(p.name, c) for c in chunk_text(read_file(p))]
    if not chunks:
        sys.exit(f"No .txt, .md or .pdf files found in '{folder}'.")
    key = hashlib.sha256((embed_model + "".join(c for _, c in chunks)).encode()).hexdigest()[:16]
    cache = pathlib.Path(f".rag_cache_{key}.npy")
    if cache.exists():
        vectors = np.load(cache)
    else:
        print(f"Embedding {len(chunks)} chunks with {embed_model} ...")
        vectors = embed([c for _, c in chunks], embed_model)
        np.save(cache, vectors)
    return chunks, vectors

def retrieve(question, chunks, vectors, embed_model, k):
    q = embed([question], embed_model)[0]
    top = np.argsort(vectors @ q)[::-1][:k]
    return [chunks[i] for i in top]

def ask(question, context, history, chat_model):
    context_text = "\n\n".join(f"[{src}] {txt}" for src, txt in context)
    system = ("You are a helpful assistant. Answer using ONLY the context below. "
              "If the answer is not in the context, say you could not find it in the documents.\n\n"
              f"Context:\n{context_text}")
    messages = [{"role": "system", "content": system}] + history[-6:] + \
               [{"role": "user", "content": question}]
    answer = ""
    with requests.post(f"{OLLAMA}/api/chat", json={"model": chat_model, "messages": messages,
                                                   "stream": True}, stream=True, timeout=600) as r:
        r.raise_for_status()
        for line in r.iter_lines():
            if line:
                token = json.loads(line).get("message", {}).get("content", "")
                print(token, end="", flush=True)
                answer += token
    print()
    return answer

def main():
    ap = argparse.ArgumentParser(description="Chat with your documents using Ollama.")
    ap.add_argument("--docs", default="docs", help="folder containing documents")
    ap.add_argument("--chat-model", default="llama3.2")
    ap.add_argument("--embed-model", default="nomic-embed-text")
    ap.add_argument("--top-k", type=int, default=4)
    a = ap.parse_args()

    chunks, vectors = build_index(a.docs, a.embed_model)
    print(f"Ready: {len(chunks)} chunks indexed. Type a question, or 'exit' to quit.\n")
    history = []
    while True:
        try:
            q = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            break
        if q.lower() in {"exit", "quit"}:
            break
        if not q:
            continue
        ctx = retrieve(q, chunks, vectors, a.embed_model, a.top_k)
        print("Bot: ", end="")
        ans = ask(q, ctx, history, a.chat_model)
        print("Sources:", ", ".join(sorted({s for s, _ in ctx})), "\n")
        history += [{"role": "user", "content": q}, {"role": "assistant", "content": ans}]

if __name__ == "__main__":
    main()
```

### Tuning tips

| Goal | Change |
|------|--------|
| More accurate answers | Use a larger chat model (for example `qwen2.5:7b`) |
| Missing details in answers | Increase `--top-k` or the chunk size |
| Answers drift outside the documents | Strengthen the system prompt rule; lower temperature |
| Large document sets | Replace the in-memory index with a vector database such as Chroma or FAISS |
| Scanned PDFs return no text | Run OCR first; `pypdf` reads only embedded text |

Embeddings are cached in `.rag_cache_*.npy` files, so restarting with unchanged documents is fast. Delete these files to force re-indexing.

### Limitations
- Answer quality depends on the chat model and on how well the chunks match the question.
- The index is rebuilt in memory on each start (only embeddings are cached).
- Tables and images inside PDFs are not interpreted.

For a no-code alternative with the same idea, see [Open WebUI](../open-webui/), which supports document upload and chat out of the box.

## Try It Yourself: Hands-On Exercises

- [ ] **Hello model**: install Ollama, run `ollama run llama3.2`, ask it three questions.
- [ ] **Compare sizes**: pull `llama3.2:1b` and `llama3.2:3b`, ask both the same question, compare speed and quality (`ollama ps` shows memory).
- [ ] **Summarizer script**: pipe any text file into the model to produce a summary.
- [ ] **Persona**: build a Modelfile for a "pirate tutor" that explains math in pirate speak.
- [ ] **API client**: write a 10-line Python script using the OpenAI client to answer a question from the command line.
- [ ] **RAG chatbot**: run the demo in section 7 on your own documents (notes, a PDF, a report) and ask five questions, including one the documents cannot answer.
- [ ] **Embeddings mini-project (bonus)**: embed 5 sentences with `nomic-embed-text` and find which one is closest to a query.

## Pricing and Models

### Free usage
- The Ollama app and CLI are free, and running models on your own hardware is unlimited at no cost.
- Free, open-weight models you can pull and run locally include `llama3.2`, `qwen2.5`, `mistral`, `gemma`, `phi`, `deepseek-r1` and `gpt-oss:20b`. Each has its own license (for example Apache 2.0, MIT, or a vendor community license), so check it before commercial use.

### Paid usage (optional)
Ollama also offers **cloud models** that run on Ollama's servers instead of your machine. Plans at the time of writing:

| Plan | Price | What it adds |
|------|-------|--------------|
| Pay as you go | $0 subscription | Pay per token for cloud models; local models remain free |
| Pro | about $16.67/month billed annually ($200/year) | Monthly usage credits and access to larger models |
| Max | $100/month | Larger credit allowance, early access to new models, more concurrent requests |
| Team | $500/month | Shared credits, centralized billing and administration |
| Enterprise | Custom | SSO, access controls, dedicated support |

Cloud usage is billed per million tokens and varies by model. Your only cost for local use is your hardware and electricity.

Pricing changes often. Confirm current details at https://ollama.com/pricing.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `connection refused` | Run `ollama serve` or start the app |
| Very slow | Model too large for your RAM/VRAM; try a smaller tag |
| Out of disk space | `ollama rm <model>`; change `OLLAMA_MODELS` path |
| Other app can't reach Ollama | Set `OLLAMA_HOST=0.0.0.0` (only on trusted networks) |

**Next:** put a friendly UI on it with [Open WebUI](../open-webui/).

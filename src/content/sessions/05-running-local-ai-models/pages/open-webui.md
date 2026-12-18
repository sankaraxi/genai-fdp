---
title: "Open WebUI"
session_label: "Local AI models"
---

Open WebUI is a self-hosted, ChatGPT-style web interface. It connects to **Ollama** and to any **OpenAI-compatible** server (LM Studio, llama.cpp server, etc.). Project: https://github.com/open-webui/open-webui

## 1. Prerequisites

- A model backend running, easiest is [Ollama](../ollama/) with at least one model pulled:
  ```bash
  ollama pull llama3.2
  ```
- Docker installed (recommended), or Python 3.11 for the pip method.

## 2. Install

### Option A: Docker (recommended)

Ollama running on the same machine:

```bash
docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui --restart always \
  ghcr.io/open-webui/open-webui:main
```

Open **http://localhost:3000**.

Ollama on another machine:

```bash
docker run -d -p 3000:8080 \
  -e OLLAMA_BASE_URL=http://<server-ip>:11434 \
  -v open-webui:/app/backend/data \
  --name open-webui --restart always \
  ghcr.io/open-webui/open-webui:main
```

NVIDIA GPU build (bundled use): use the `:cuda` image tag with `--gpus all`. An image with Ollama bundled is also published as `:ollama`; see the project README for current tags.

### Option B: pip

```bash
python -m venv webui-env
source webui-env/bin/activate      # Windows: webui-env\Scripts\activate
pip install open-webui
open-webui serve                    # default http://localhost:8080
```

## 3. First-time setup

1. Open the web address in your browser.
2. Create an account. **The first account becomes the admin.** Data stays on your machine.
3. Pick a model from the dropdown at the top (Ollama models appear automatically).
4. Start chatting.

If no models appear: **Settings → Admin Settings → Connections**, and check the Ollama URL.

### Connect other backends (OpenAI-compatible)

In **Admin Settings → Connections → OpenAI API**, add:

| Backend | URL |
|---------|-----|
| LM Studio | `http://host.docker.internal:1234/v1` |
| llama.cpp `llama-server` | `http://host.docker.internal:8080/v1` |
| Other | any OpenAI-compatible `/v1` URL |

(Use `localhost` instead of `host.docker.internal` when not running in Docker.) The API key can be any placeholder for local servers.

## 4. Key features to explore

| Feature | How to use it |
|---------|---------------|
| **Multi-model chat** | Add several models in one conversation to compare answers |
| **Documents / RAG** | Upload files in a chat or the Knowledge/Workspace area, then ask questions with `#` references |
| **Web search** | Enable and configure a search provider in settings |
| **Custom models / presets** | Workspace → Models: set a system prompt and parameters |
| **Prompts library** | Save reusable prompts with `/` shortcuts |
| **Tools / Functions** | Add Python-based extensions for extra abilities |
| **Users & roles** | Admin panel to invite others on your network |
| **Voice & image** | Optional speech and image-generation integrations |

## 5. Demo: chat with your own document

1. Click the **+** / attach icon in the chat box and upload a PDF or text file.
2. Ask: "What are the 5 main points of this document?"
3. Follow up: "Which section mentions deadlines?"

Tip: RAG quality depends on the embedding settings and the model's context size.

## Try It Yourself: Hands-On Exercises

- [ ] **Launch**: run the Docker command and create your admin account.
- [ ] **Compare models**: pull two models in Ollama, run the same prompt in both side by side.
- [ ] **Custom assistant**: create a preset "Email Polisher" with a system prompt that rewrites emails politely.
- [ ] **Document Q&A**: upload a document and ask 3 questions that need info from the file.
- [ ] **Connect LM Studio or llama.cpp** as an extra connection and see its models appear.
- [ ] **Share on your network (bonus)**: access it from your phone using `http://<your-computer-ip>:3000`, and create a second user account. Do this only on a trusted network.

## Pricing and Models

### Free usage
- Open WebUI is free to self-host under the Open WebUI License (a BSD-3-Clause license with a branding-protection clause). Standard internal use with the original branding intact needs no paid license.
- It ships with no models of its own. Connect it to a backend such as Ollama, LM Studio or `llama-server` and use any free, open-weight model they provide (for example `llama3.2`, `qwen2.5`, `gemma`, `mistral`).

### Paid usage (optional)
- **Enterprise license**: required to white-label or change the Open WebUI branding in larger deployments (the license sets a threshold of more than 50 users in a rolling 30 days), and offers support agreements and enterprise features. Pricing is by contact with sales.
- **Cloud model providers**: you can add OpenAI-compatible providers (OpenAI, Anthropic through a compatible gateway, Groq and others) using your own API keys. Those providers bill you directly per token; Open WebUI itself adds no usage charge.
- Infrastructure cost: a server or GPU if you host it for a team.

Review the license at https://docs.openwebui.com/license/ before commercial rollout.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| No models listed | Check Ollama is running; fix the connection URL; with Docker use `host.docker.internal` |
| Container can't reach host | Make sure the `--add-host` flag is present |
| Lost chats after update | Always mount the volume: `-v open-webui:/app/backend/data` |
| Update to latest | `docker pull ghcr.io/open-webui/open-webui:main`, then stop, remove and re-run the container (the volume keeps your data) |
| Security | Don't expose the port to the internet without HTTPS and strong auth |

**Related:** [Ollama](../ollama/) · [LM Studio](../lm-studio/) · [llama.cpp](../llama-cpp/)

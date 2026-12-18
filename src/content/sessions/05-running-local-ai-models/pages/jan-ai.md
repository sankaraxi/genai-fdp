---
title: "Jan AI"
session_label: "Local AI models"
---

Jan is a free, open-source desktop app that works as an offline ChatGPT alternative. It runs models locally and can also connect to cloud providers if you choose. Website: https://jan.ai · Source: https://github.com/janhq/jan

## 1. Install

1. Download the installer for Windows, macOS or Linux from https://jan.ai.
2. Install and open Jan.
3. Check the site or README for current system requirements.

## 2. Basic usage

### Download a model
1. Open the **Hub** (model browser) in the sidebar.
2. Choose a model that fits your RAM (Jan usually indicates whether it can run on your device).
3. Click **Download**.

### Chat
1. Start a **New Chat**.
2. Select the downloaded model.
3. Type your message.

### Settings worth knowing
- **Model parameters**: temperature, max tokens, context length.
- **Assistants / instructions**: define a custom system prompt for a specific role.
- **Hardware**: choose CPU or GPU where available.
- **Remote providers**: add API keys if you also want to use cloud models alongside local ones (optional, not needed for offline use).

(Menu names can differ by version.)

## 3. Demo: local API server

Jan can expose an OpenAI-compatible server:

1. Open **Settings → Local API Server** (or similar).
2. Note the host, port (commonly `1337`) and API key setting.
3. Start the server with a model loaded.

```bash
curl http://localhost:1337/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JAN_API_KEY" \
  -d '{
    "model": "your-model-id",
    "messages": [{"role": "user", "content": "Tell me a fun fact about space."}]
  }'
```

Python:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:1337/v1", api_key="YOUR_JAN_API_KEY")
r = client.chat.completions.create(
    model="your-model-id",
    messages=[{"role": "user", "content": "Suggest 3 names for a coffee shop."}],
)
print(r.choices[0].message.content)
```

Use the exact port, key and model ID shown in your app.

## 4. Privacy notes

- Conversations and models are stored locally on your computer.
- Local models work without an internet connection after download.
- If you add cloud providers, those requests do leave your machine, so keep local-only models for sensitive work.

## Try It Yourself: Hands-On Exercises

- [ ] **Install and chat**: download a small model from the Hub and ask it for a study plan.
- [ ] **Assistant**: create a "Language Tutor" assistant with instructions to correct your Spanish (or any language) gently.
- [ ] **Offline test**: disconnect from the internet and confirm chat still works.
- [ ] **Compare**: ask the same question here and in [LM Studio](../lm-studio/) or [Ollama](../ollama/), noting speed and quality.
- [ ] **API call**: enable the local server and make a request with curl.
- [ ] **Plug into an editor or script (bonus)**: point any OpenAI-compatible tool at Jan's server URL.

## Pricing and Models

### Free usage
- Jan is free and open source (Apache 2.0). There are no subscription tiers, and local models run offline with no usage limits.
- Download free, open-weight models from the Hub, for example Llama, Qwen, Gemma, Mistral and Phi families, or Jan's own models. Each model has its own license, so check it before commercial use.

### Paid usage (optional)
- Jan itself has no paid plan.
- You can connect cloud providers (such as OpenAI, Anthropic, Groq or Mistral) with your own API key. Those providers bill you directly based on tokens used, at their own rates.

Pricing for third-party providers changes often; check each provider's pricing page.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Model fails to start | Try a smaller model or lower context length |
| Slow responses | Enable GPU if supported; close other apps |
| API 401 error | Check the API key in the request matches Jan's setting |
| Can't find a setting | Menus vary by version; consult the Jan docs |

**Compare with:** [LM Studio](../lm-studio/)

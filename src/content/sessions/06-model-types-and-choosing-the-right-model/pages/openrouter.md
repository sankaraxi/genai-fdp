---
title: "OpenRouter"
session_label: "Model types and choosing a model"
---
 
> **In one line:** OpenRouter lets you use hundreds of AI models (Claude, GPT, Gemini, Llama, DeepSeek and more) through **one account, one API key and one URL**.
 
--- 
## 1. What is OpenRouter?
 
Think of it like a **universal remote for AI models**. Normally each AI company has its own website, key, billing and code format. OpenRouter sits in the middle, so you talk to it once and it talks to all of them.

 
**Why people like it**
- Switch models by changing one text string, with no rewrite
- One bill instead of many
- Automatic backup if a model or provider is down
- Easy cost comparison across providers
 
---

## 2. Setup in 5 steps
 
 
| Step | What to do |
|---|---|
| 1 | Create an account at **openrouter.ai** |
| 2 | Add credits (you can also use the free models without paying) |
| 3 | Go to *Settings → Keys* and create an API key |
| 4 | Use this base URL: `https://openrouter.ai/api/v1` |
| 5 | Choose a model from [openrouter.ai/models](https://openrouter.ai/models) and send a request |
 
Keep your key private. Never paste it into public code or screenshots.
 
### Example code (Python)
 
OpenRouter works with the standard OpenAI library. You only change `base_url` and `api_key`.
 
```python
from openai import OpenAI
 
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="YOUR_OPENROUTER_KEY",
)
 
response = client.chat.completions.create(
    model="anthropic/claude-sonnet-5-5",   # change this to try another model
    messages=[{"role": "user", "content": "Explain OpenRouter in one sentence."}],
)
 
print(response.choices[0].message.content)
```
 
### Example code (curl)
 
```bash
curl https://openrouter.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```
 
Model names look like `provider/model-name`. Copy the exact name from the models page, because names change over time.
 
---
 
## 3. Backup models (fallbacks)
 
If your first-choice model is down or busy, OpenRouter can automatically try the next one.
 

 
---
 
## 4. Common use cases
 
| Use case | How OpenRouter helps |
|---|---|
| **Compare models** | Test Claude vs GPT vs Gemini on your own prompts with one key |
| **Build chatbots and apps** | Let users pick their model, or keep working if one provider fails |
| **Save money** | Use cheap or free models for easy tasks, strong ones for hard tasks |
| **Coding tools** | Plug into editors and tools that accept an OpenAI-compatible URL |
| **Prototyping** | Start on free models, upgrade later without changing code |
| **Multimodal work** | Endpoints for images, audio, video and embeddings |
| **Testing prompts** | Pair with Promptfoo to test one prompt across many models |
 
---
 
## 5. Feature cheat-sheet
 
| Feature | Plain-English meaning |
|---|---|
| **Unified API** | One format for every model, compatible with the OpenAI library |
| **Model routing** | Picks or switches models for you |
| **Fallbacks** | Backup models if the first one fails |
| **Provider routing** | The same model can be hosted by several companies. Choose by price, speed or reliability |
| **Variants** (`:free`, `:nitro`, `:online`) | Add to a model name for free access, faster providers, or web search |
| **Prompt caching** | Re-uses repeated text to lower cost on supported models |
| **Structured outputs** | Forces the answer into a strict JSON shape |
| **Streaming** | Shows the answer word by word as it is generated |
| **BYOK** | Bring your own provider key, using your own rate limits |
| **Data policy routing** | Only use providers whose privacy rules you accept |
| **Usage info** | Returns token counts and cost with each reply |
| **Enterprise controls** | SSO, policies and SLAs for companies |
 
---
 
## 6. Pricing, simply
 
- You pay **per token** (small pieces of text). Prices are shown per million tokens, usually with a different price for input and output.
- OpenRouter passes through the provider's price with **no markup on inference**, but charges a **fee when you buy credits**.
- The free tier includes 25+ free models with a limit of about 50 requests per day.
- Prices and limits change, so check [openrouter.ai/pricing](https://openrouter.ai/pricing) before relying on them.
 
---
 
## 7. Which models are available?
 
| Group | Examples |
|---|---|
| Closed frontier models | Anthropic Claude, OpenAI GPT, Google Gemini, xAI Grok |
| Open-weight models | Meta Llama, DeepSeek, Qwen, Mistral |
| Image, audio, video | Filter by modality on the models page |
 
The full list is long and changes weekly. Browse and filter it at **[openrouter.ai/models](https://openrouter.ai/models)** by price, context length, provider and capability.
 
---
 
## 8. Quick tips for beginners
 
1. Start with a free model to test your code at no cost.
2. Set a **spending limit** on your key so mistakes can't get expensive.
3. Keep the model name in one variable so switching is easy.
4. Add a fallback model for anything important.
5. Store your key in an environment variable, not in your code.

---
title: "LM Studio"
session_label: "Local AI models"
---

LM Studio is a desktop app (Windows, macOS, Linux) for discovering, downloading and chatting with local models, plus a local OpenAI-compatible server. Website: https://lmstudio.ai

## 1. Install

1. Download the installer from https://lmstudio.ai for your OS.
2. Install and launch it.
3. Check the system requirements on the site (a recent CPU with AVX2, or Apple Silicon; a GPU is recommended).

## 2. Basic usage (GUI)

The app is organized in sidebar sections (names may vary slightly by version):

| Section | What it does |
|---------|--------------|
| **Discover** | Search and download models (from Hugging Face) |
| **Chat** | Chat with a loaded model |
| **My Models** | Manage downloaded models |
| **Developer** | Start the local API server, view logs |

### Steps to your first chat
1. Open **Discover**, search for a small model (e.g. a ~3B–8B instruct model).
2. Pick a quantization, `Q4_K_M` is a good default. LM Studio hints whether it fits your hardware.
3. Click **Download**.
4. Open **Chat**, select the model at the top, and start typing.

### Useful settings (right panel in Chat)
- **System prompt**: set the assistant's behavior.
- **Temperature**: lower = focused, higher = creative.
- **Context length**: larger uses more memory.
- **GPU offload**: how many layers go to the GPU (increase until memory is full).

You can also attach documents to chat with them (local RAG), depending on version.

## 3. Demo: local server

1. Go to the **Developer** tab.
2. Select a model and start the server (default `http://localhost:1234`).
3. Test it:

```bash
curl http://localhost:1234/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "your-loaded-model-name",
    "messages": [{"role": "user", "content": "Say hello in 3 languages."}],
    "temperature": 0.7
  }'
```

Python:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:1234/v1", api_key="lm-studio")
r = client.chat.completions.create(
    model="your-loaded-model-name",
    messages=[{"role": "user", "content": "Give me a packing list for a 2-day hike."}],
)
print(r.choices[0].message.content)
```

The model identifier is shown in the Developer tab / model list.

## 4. Command line: `lms`

LM Studio ships a CLI called `lms` (you may need to run its bootstrap once from the app's settings or docs).

```bash
lms ls                 # list downloaded models
lms get <model>        # download a model
lms load <model>       # load into memory
lms ps                 # show loaded models
lms server start       # start the API server
lms server stop
lms chat               # chat in terminal
```

Run `lms --help` to see what your version supports.

## 5. Demo: Structured Data Extractor (Text to JSON)

Local models are well suited to turning messy, unstructured text into clean data without sending anything to an outside service. This demo converts invoices, resumes and support messages into validated JSON.

It relies on LM Studio's **structured output** feature: the request includes a JSON schema, and the model's reply is constrained to match it. The result is always valid JSON with the fields you asked for, which makes it safe to feed into spreadsheets, databases or scripts.

### How it works

```
Text file --> prompt + JSON schema (response_format) --> LM Studio local server --> chat model
                                                                                      |
                                              valid JSON that matches the schema <----+
```

### Setup

**1. In LM Studio:**
- Download an instruct model (for example a Qwen 2.5 7B or Llama 3.2 3B instruct build).
- Open the **Developer** tab, load the model and start the server (default `http://localhost:1234`).

**2. On your computer:**

```bash
pip install requests

lmstudio-extractor-demo/
  extract.py          # the script below
  requirements.txt
  samples/            # invoice.txt, resume.txt, ticket.txt
```

### Run

```bash
cd lmstudio-extractor-demo
python extract.py samples/invoice.txt --type invoice
python extract.py samples/resume.txt  --type resume
python extract.py samples/ticket.txt  --type ticket --out result.json
cat samples/ticket.txt | python extract.py - --type ticket     # read from stdin
```

Use `--model "your-model-id"` if you have more than one model loaded. Otherwise the script picks the first non-embedding model reported by the server.

### Sample input and output

Input (`samples/invoice.txt`):

```
Brightline Office Supplies
Invoice #INV-20417        Date: March 3, 2026

Bill to: Northwind Studio

3 x Ergonomic keyboard @ 49.50 USD
10 x Notebook pack (5) @ 6.20 USD
1 x Desk lamp @ 28.00 USD

Total due: 238.50 USD. Payment terms: 14 days.
```

Output (illustrative; exact values depend on the model):

```json
{
  "vendor": "Brightline Office Supplies",
  "invoice_number": "INV-20417",
  "date": "2026-03-03",
  "currency": "USD",
  "line_items": [
    { "description": "Ergonomic keyboard", "quantity": 3, "unit_price": 49.5 },
    { "description": "Notebook pack (5)", "quantity": 10, "unit_price": 6.2 },
    { "description": "Desk lamp", "quantity": 1, "unit_price": 28.0 }
  ],
  "total": 238.5
}
```

Support-message classification example (`--type ticket`):

```json
{
  "category": "billing",
  "priority": "high",
  "sentiment": "negative",
  "summary": "Customer was charged twice and has not received a reply to an earlier email.",
  "action_required": "Refund the duplicate charge and respond to the customer."
}
```

### Full script: `extract.py`

```python
#!/usr/bin/env python3
"""Turn messy text into validated, structured JSON using the LM Studio local server.

LM Studio supports structured output: the model's reply is constrained to a
JSON schema, so the result is always parseable.

Before running, in LM Studio: load a chat model and start the server
(Developer tab, default http://localhost:1234).
"""
import argparse
import json
import pathlib
import sys

import requests

BASE = "http://localhost:1234/v1"

SCHEMAS = {
    "invoice": {
        "description": "Extract invoice details.",
        "schema": {
            "type": "object",
            "properties": {
                "vendor": {"type": "string"},
                "invoice_number": {"type": "string"},
                "date": {"type": "string", "description": "YYYY-MM-DD"},
                "currency": {"type": "string"},
                "line_items": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "description": {"type": "string"},
                            "quantity": {"type": "number"},
                            "unit_price": {"type": "number"},
                        },
                        "required": ["description", "quantity", "unit_price"],
                    },
                },
                "total": {"type": "number"},
            },
            "required": ["vendor", "invoice_number", "date", "currency", "line_items", "total"],
        },
    },
    "resume": {
        "description": "Extract candidate details from a resume or bio.",
        "schema": {
            "type": "object",
            "properties": {
                "name": {"type": "string"},
                "email": {"type": "string"},
                "years_experience": {"type": "number"},
                "skills": {"type": "array", "items": {"type": "string"}},
                "latest_role": {"type": "string"},
                "education": {"type": "string"},
            },
            "required": ["name", "email", "years_experience", "skills", "latest_role", "education"],
        },
    },
    "ticket": {
        "description": "Classify a customer support message.",
        "schema": {
            "type": "object",
            "properties": {
                "category": {"type": "string", "enum": ["billing", "technical", "account", "other"]},
                "priority": {"type": "string", "enum": ["low", "medium", "high"]},
                "sentiment": {"type": "string", "enum": ["positive", "neutral", "negative"]},
                "summary": {"type": "string"},
                "action_required": {"type": "string"},
            },
            "required": ["category", "priority", "sentiment", "summary", "action_required"],
        },
    },
}

def detect_model():
    r = requests.get(f"{BASE}/models", timeout=30)
    r.raise_for_status()
    ids = [m["id"] for m in r.json()["data"] if "embed" not in m["id"].lower()]
    if not ids:
        sys.exit("No chat model is loaded in LM Studio.")
    return ids[0]

def extract(text, kind, model):
    spec = SCHEMAS[kind]
    body = {
        "model": model,
        "temperature": 0,
        "messages": [
            {"role": "system",
             "content": f"{spec['description']} Use only information present in the text. "
                        "If a value is missing, use an empty string or 0."},
            {"role": "user", "content": text},
        ],
        "response_format": {
            "type": "json_schema",
            "json_schema": {"name": kind, "strict": True, "schema": spec["schema"]},
        },
    }
    r = requests.post(f"{BASE}/chat/completions", json=body, timeout=600)
    r.raise_for_status()
    return json.loads(r.json()["choices"][0]["message"]["content"])

def main():
    ap = argparse.ArgumentParser(description="Structured data extraction with LM Studio.")
    ap.add_argument("file", help="text file to read, or '-' for stdin")
    ap.add_argument("--type", choices=SCHEMAS, required=True, help="what to extract")
    ap.add_argument("--model", default=None, help="model id (auto-detected if omitted)")
    ap.add_argument("--out", default=None, help="save the JSON to this file")
    a = ap.parse_args()

    text = sys.stdin.read() if a.file == "-" else pathlib.Path(a.file).read_text(encoding="utf-8")
    try:
        model = a.model or detect_model()
        result = extract(text, a.type, model)
    except requests.ConnectionError:
        sys.exit("Cannot reach LM Studio at http://localhost:1234. Start the server in the Developer tab.")
    output = json.dumps(result, indent=2, ensure_ascii=False)
    print(output)
    if a.out:
        pathlib.Path(a.out).write_text(output, encoding="utf-8")

if __name__ == "__main__":
    main()
```

### Customizing

| Goal | Change |
|------|--------|
| Extract different fields | Add a new entry to the `SCHEMAS` dictionary (properties, types, required list) |
| Restrict a field to fixed values | Use `"enum": [...]` in the schema, as the ticket category does |
| Process many files | Loop over a folder and write one JSON file per input, or collect results into a CSV |
| Better accuracy | Use a larger model; keep `temperature` at 0 |
| Wrong or missing values | Check the source text actually contains the value; the prompt tells the model not to invent data |

### Limitations
- Structured output guarantees the format, not the correctness. Always spot-check extracted values, especially numbers.
- Very long documents may exceed the model's context length; split them first.
- Scanned documents need OCR before extraction.

## Try It Yourself: Hands-On Exercises

- [ ] **First chat**: download a small instruct model and ask it to explain recursion.
- [ ] **Quantization test**: download the same model in `Q4` and `Q8`, compare speed and answer quality.
- [ ] **System prompt**: set "You are a strict code reviewer", then paste a short function for review.
- [ ] **Document chat**: attach a PDF or text file and ask 3 questions about it.
- [ ] **API call**: start the server and send a request using curl or Python.
- [ ] **Structured extractor**: run the demo in section 5 on your own text (an invoice, a resume, an email) and check each extracted value against the source. Then add a new schema of your own.
- [ ] **Connect another tool (bonus)**: point [Open WebUI](../open-webui/) at `http://localhost:1234/v1` as an OpenAI-compatible connection.

## Pricing and Models

### Free usage
- The LM Studio desktop app is free for both personal and work use; no separate commercial license is required.
- Free, open-weight models can be downloaded from the built-in Discover tab (sourced from Hugging Face), for example Llama, Qwen, Gemma, Mistral, Phi and gpt-oss families in GGUF (or MLX on Apple Silicon). Each model carries its own license, so check it before commercial use.
- Running models locally has no per-token cost.

### Paid usage (optional)
- **Enterprise**: central deployment, single sign-on and model access controls, with pricing by contact.
- **Optional hosted/cloud inference**: LM Studio has introduced separate cloud-based options for models too large for local hardware, billed by usage. These are not required for local use.

Offerings and prices change. Confirm current details at https://lmstudio.ai/pricing.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Model won't load | Too big; pick a smaller model or lower quantization, reduce context length |
| Slow generation | Increase GPU offload; close other heavy apps |
| API returns 404 for model | Use the exact identifier shown in the app; make sure the model is loaded |
| Port in use | Change the server port in the Developer settings |

**Related:** a fully open-source desktop alternative is [Jan AI](../jan-ai/).

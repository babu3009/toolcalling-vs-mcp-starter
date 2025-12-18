# Tool Calling vs MCP Starter (Python + Node.js)

This repo is a practical companion for your blog section on **Tool Calling vs MCP**.

It includes:
- Tool Calling demos (Python + Node.js) using OpenAI function calling flow
- MCP servers (Python + Node.js) exposing the same "get_weather" tool over MCP (stdio)
- Optional: MCP Inspector commands to test MCP servers interactively

> Note on models: Tool Calling scripts default to an env-based model name. Use any model you have access to.

---

## Prerequisites

- Python 3.10+
- Node.js 18+ (16+ is usually fine for MCP docs, but 18+ is safer in practice)
- An OpenAI API key for Tool Calling demos

---

## Quick start

### 1) Clone and set env

Create a `.env` at repo root:

```bash
cp .env.example .env
```

Update `.env` with your key.

---

## Tool Calling (Python)

### Setup

```bash
cd python
python -m venv .venv
# macOS/Linux
source .venv/bin/activate
# Windows (PowerShell)
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

### Run

```bash
python tool_calling_demo.py
```

---

## Tool Calling (Node.js)

### Setup

```bash
cd node
npm install
```

### Run

```bash
npm run tool-calling
```

---

## MCP Server (Python)

This uses the MCP Python package with FastMCP style server.

### Setup

```bash
cd python
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Run (stdio)

```bash
python mcp_server.py
```

Important:
- When using stdio MCP servers, **do not print to stdout**. It corrupts JSON-RPC.
- If you need logs, log to stderr.

---

## MCP Server (Node.js)

### Setup

```bash
cd node
npm install
```

### Run (stdio)

```bash
npm run mcp-server
```

Important:
- For stdio MCP servers, **avoid console.log()** (stdout).
- Use `console.error()` if you must log.

---

## Test MCP Servers with MCP Inspector (recommended)

From repo root:

### Inspect Node MCP server
```bash
npx @modelcontextprotocol/inspector node ./node/mcp-server.mjs
```

### Inspect Python MCP server
```bash
npx @modelcontextprotocol/inspector python ./python/mcp_server.py
```

In Inspector:
- Go to **Tools**
- Run `get_weather` with `{ "city": "Bengaluru" }`

---

## Troubleshooting

### Tool Calling: “No tool call found for function call output with call_id”
Make sure you add the model’s tool call messages (`response.output`) back into the running input list *before* you attach `function_call_output`. This repo’s scripts do that correctly.

### MCP server shows no tools
- Ensure the server launches successfully via stdio.
- Ensure you are not writing to stdout (Python print / console.log).

---

## What to change for production

- Replace the stubbed weather function with a real API call (and add timeouts/retries).
- Add auth and least-privilege controls for MCP tools (especially if exposing DB or infra actions).
- Add structured logging and tracing (stderr/file for stdio servers).

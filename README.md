# MiniMax H4 API MCP Server (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/minimax-h3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** MiniMax has not announced a public Hailuo / MiniMax H4 video API yet. This repository ships ready-to-run BeatAPI integrations targeting live **MiniMax H3** (`minimax-h3`), **MiniMax H3 Normal** (`minimax-h3-normal`), **MiniMax H3 Fast** (`minimax-h3-fast`), and **MiniMax H3 Max** (`minimax-h3-max`), with `BEATAPI_MODEL` overridable on Day 0.

Connect Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or any Model Context Protocol (MCP) client directly to **BeatAPI's MiniMax H4 workflow** (`POST /v1/videos/tasks`, default live model `minimax-h3`).

- **Live Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (minimax-h3)` | **$0.02** / second | $0.16 per 8s clip |
| `768p (minimax-h3)` | **$0.03** / second | $0.24 per 8s clip |
| `1080p (minimax-h3)` | **$0.047** / second | $0.376 per 8s clip |
| `2K (minimax-h3)` | **$0.05** / second | $0.40 per 8s clip (up to 15s) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one API key across every video, image, and audio model.

## Quick Start

### Claude Desktop / Cursor / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "minimax-h4": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/minimax-h4-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add minimax-h4 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/minimax-h4-mcp
```

### Local & Docker

```bash
git clone https://github.com/BeatAPI/minimax-h4-mcp.git
cd minimax-h4-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start       # stdio (default)
BEATAPI_API_KEY=sk-your-key npm run start:http  # Streamable HTTP at :8000/mcp
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). `minimax_h4_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `minimax-h3` | Override target model slug at runtime for instant Day-0 upgrades (supported live models: `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) for Streamable HTTP MCP. |

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **MiniMax H3 Max API:** [beatapi.io/minimax-h3-max-api](https://beatapi.io/minimax-h3-max-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/minimax-h4-comfyui](https://github.com/BeatAPI/minimax-h4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-minimax-h4](https://github.com/BeatAPI/n8n-nodes-minimax-h4)
- **Python / Node / cURL Starter Kit:** [BeatAPI/minimax-h4-api](https://github.com/BeatAPI/minimax-h4-api)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).

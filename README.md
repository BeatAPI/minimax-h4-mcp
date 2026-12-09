<p align="center">
  <img src="assets/banner.svg" alt="MiniMax H4 / Hailuo 4 MCP Server by BeatAPI" width="100%" />
</p>

# MiniMax H4 / Hailuo 4 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/minimax-h4-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/minimax-h4-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/minimax-h4-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/minimax-h4-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/minimax-h3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fminimax-h4-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local MCP server for model-specific tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Watchlist Notice:** MiniMax has not announced a public Hailuo / MiniMax H4 video API yet. This repository ships ready-to-run BeatAPI integrations targeting live **MiniMax H3** (`minimax-h3`), **MiniMax H3 Normal** (`minimax-h3-normal`), **MiniMax H3 Fast** (`minimax-h3-fast`), and **MiniMax H3 Max** (`minimax-h3-max`), with `BEATAPI_MODEL` overridable on Day 0.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **MiniMax H4 / Hailuo 4** on BeatAPI (`POST /v1/videos/tasks`, default live route `minimax-h3`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Live Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI MiniMax H4 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=minimax-h3"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for MiniMax H4?

| Capability | BeatAPI (`minimax-h3`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 480p (minimax-h3): **$0.02**/s · 768p (minimax-h3): **$0.03**/s · 1080p (minimax-h3): **$0.047**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Ultra-low per-second pricing starting at $0.02/s (480p) and $0.05/s (2K) with zero subscription lock-in | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (minimax-h3)` | **$0.02** / second | $0.16 per 8s clip |
| `768p (minimax-h3)` | **$0.03** / second | $0.24 per 8s clip |
| `1080p (minimax-h3)` | **$0.047** / second | $0.376 per 8s clip |
| `2K (minimax-h3)` | **$0.05** / second | $0.40 per 8s clip (up to 15s) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Available MCP Tools & Resources

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `minimax_h4_text_to_video` | `POST /v1/videos/tasks` | Generate 4–30s video (480p/768p/1080p/2K) from a text prompt. |
| `minimax_h4_image_to_video` | `POST /v1/videos/tasks` | Animate a `first_frame_url` (and optional `last_frame_url`) into smooth video. |
| `minimax_h4_reference_to_video` | `POST /v1/videos/tasks` | Multi-modal reference generation with up to 9 images, 3 videos, and 3 audio files (@image1, @video1, @audio1). |
| `minimax_h4_get_task` | `GET /v1/tasks/{task_id}` | Check status, usage receipt, and final MP4 URL (supports `wait_until_done: true`). |
| `minimax_h4_upload_file` | `POST /v1/files` | Upload local image/video/audio files directly and get back a public HTTPS URL. |
| `minimax_h4_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `minimax-h3` specs, watchlist status, and verified per-second rates. |

- **MCP Resource:** `minimax-h4://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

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

### 2. Claude Code CLI

```bash
claude mcp add minimax-h4 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/minimax-h4-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/minimax-h4-mcp.git
cd minimax-h4-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-minimax-h4-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-minimax-h4-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-minimax-h4-mcp
```

## Example Agent Prompts

- *"Call `minimax_h4_pricing_and_specs` and estimate the exact cost of a 10-second 768p clip on BeatAPI."*
- *"Generate a 5-second 768p 16:9 video of a ceramicist shaping wet clay in warm morning studio light using `minimax_h4_text_to_video`."*
- *"Upload `./keyframe.png` with `minimax_h4_upload_file`, then animate it into a cinematic 5-second dolly-in shot via `minimax_h4_image_to_video`."*
- *"Poll task `tsk_12345` with `minimax_h4_get_task` (`wait_until_done: true`) and return the final MP4 URL."*

## Production Prompt & Workflow Cookbook (MiniMax H3 / H4 Watchlist)

Live `minimax-h3` is BeatAPI's **highest-margin high-volume video engine**, starting at **$0.02/sec (480p)** and scaling to native **2K ($0.05/sec)**:

### Recipe 1: Ultra-Low-Cost Social & Ad Variant Scaling
- Generate 10 distinct 8-second creative hooks at 768p (**$0.24 each / $2.40 total**):
  > *"Fast-paced tabletop commercial shot of sparkling yuzu tonic pouring over crystal ice cubes in sunlit glassware, crisp fizz and upbeat motion blur."*

### Recipe 2: Native 2K Hero Shots (15s Ceiling)
- Keep `duration <= 15` when selecting `resolution: "2K"` (**$0.05/sec**, `$0.40` per 8s clip):
  > *"Aerial twilight orbit around a glass Nordic cabin glowing warmly amidst snow-covered pines, subtle aurora shimmer overhead, 2K sharp micro-detail."*

### Recipe 3: Tiered Model Selection Across the H3 Family
- `minimax-h3-fast`: fastest turnaround for interactive apps & chatbots.
- `minimax-h3` / `minimax-h3-normal`: balanced daily production default.
- `minimax-h3-max`: highest cinematic detail for flagship brand deliverables.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "minimax-h3",
    "prompt": "Slow tracking shot across misty cedar mountains at sunrise, crisp natural wind ambience.",
    "duration": 5,
    "resolution": "768p",
    "aspect_ratio": "16:9"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `minimax_h4_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `minimax-h3` | Runtime model override for Day-0 switching (live options: `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `minimax-h3` (selectable live models: `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max`)
- 480p, 768p, and 1080p support up to 30 seconds; 2K outputs support up to 15 seconds.
- Multimodal reference ceiling: up to 9 images + 3 videos + 3 audio files (`@image1`, `@video1`, `@audio1`).
- Audio references must be paired with at least one visual reference.
- Switch between `minimax-h3`, `minimax-h3-fast`, and `minimax-h3-max` via a single `model` parameter.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is MiniMax H4 / Hailuo 4 officially released yet?
No. MiniMax (Hailuo AI) has not launched a confirmed public `minimax-h4` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`minimax-h3`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run MiniMax H4 via BeatAPI?
Live MiniMax H3 on BeatAPI: 480p $0.02/s ($0.16/8s) · 768p $0.03/s ($0.24/8s) · 1080p $0.047/s ($0.38/8s) · 2K $0.05/s ($0.40/8s). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new MiniMax H4 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `minimax-h3` accepts up to **9 reference images**, **3 reference videos**, and **3 audio files** (@image1, @video1, @audio1) with resolutions up to **2K** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `minimax_h4_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `minimax_h4_pricing_and_specs`).

## Related BeatAPI Projects

- **MiniMax H3 API Pricing & Provider Comparison:** [beatapi.io/blog/minimax-h3-api-pricing](https://beatapi.io/blog/minimax-h3-api-pricing)
- **MiniMax H3 Multimodal Reference Tutorial:** [beatapi.io/blog/minimax-h3-multimodal-reference-tutorial](https://beatapi.io/blog/minimax-h3-multimodal-reference-tutorial)
- **MiniMax H3 Prompt Guide:** [beatapi.io/blog/minimax-h3-prompt-guide](https://beatapi.io/blog/minimax-h3-prompt-guide)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **MiniMax H3 Max API:** [beatapi.io/minimax-h3-max-api](https://beatapi.io/minimax-h3-max-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/minimax-h4-comfyui](https://github.com/BeatAPI/minimax-h4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-minimax-h4](https://github.com/BeatAPI/n8n-nodes-minimax-h4)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/minimax-h4-api](https://github.com/BeatAPI/minimax-h4-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).

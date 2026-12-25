# MiniMax H4 API preview · MCP server

[MiniMax H4 API status](https://beatapi.io/minimax-h4-api) · [H3 prompt gallery](https://beatapi.io/minimax-h3-prompts) · [H3 API docs](https://beatapi.io/docs/api-reference/video-api/minimax-h3) · [H4 watchlist](https://beatapi.io/blog/what-is-minimax-h4)

![MiniMax H4 preview with H3 examples](assets/banner.svg)

Connect your agent to the MCP server and inspect the H3 settings before submitting a video task. Keep the prompt and resulting H3 clip for comparison.

**H4 is a working name.** These examples use `minimax-h3`. All limits and estimates apply to H3 only. For base estimates, omit video references. Limit 2K clips to 15 seconds. H4 availability, model ID and pricing remain unconfirmed.

[Hosted MCP setup](https://beatapi.io/docs/integrations/mcp) · [Glama listing](https://glama.ai/mcp/servers/BeatAPI/minimax-h4-mcp)

[Get an API key](https://beatapi.io/dashboard/apikeys) to submit a paid task. Keep credentials out of shared files.

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI MiniMax H3 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=minimax-h3"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Estimate H3 costs

Check the current [H3 rate](https://beatapi.io/minimax-h3-api) for your model and resolution. Multiply that rate by the requested seconds. Local estimators use a snapshot and can drift from the live price.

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

- *"Call `minimax_h4_pricing_and_specs` and estimate the base cost of a 10-second 768p clip on BeatAPI."*
- *"Generate a 5-second 768p 16:9 video of a ceramicist shaping wet clay in warm morning studio light using `minimax_h4_text_to_video`."*
- *"Upload `./keyframe.png` with `minimax_h4_upload_file`, then animate it into a cinematic 5-second dolly-in shot via `minimax_h4_image_to_video`."*
- *"Poll task `tsk_12345` with `minimax_h4_get_task` (`wait_until_done: true`) and return the final MP4 URL."*

## A repeatable H3 camera test

Keep the subject and light fixed. Run the shot once as written, then replace the camera movement with a locked shot. Compare the reflection and the edges of the cup.

```text
A white ceramic cup sits on a wet slate table by a window. A stripe of morning light crosses the handle. The camera slowly moves left as one drop slides down the cup. Keep the rim round and the handle still.
```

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
| `BEATAPI_MODEL` | `minimax-h3` | Runtime model override for the H3 baseline (live options: `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max`). |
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

### 1. Can I submit an H4 task here?
The current examples submit H3 jobs. Check [H4 availability](https://beatapi.io/minimax-h4-api) before changing the model.

### 2. What does H4 cost?
There is no H4 quote in this integration. H3 estimates cover the baseline only.

### 3. How should I migrate?
Check the published model ID, supported inputs, pricing and polling contract first. Test one shot before changing a batch.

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

- [H4 prompt watchlist and H3 comparison shots](https://github.com/BeatAPI/awesome-minimax-h4-prompts) · [BeatAPI documentation](https://beatapi.io/docs)
- **MiniMax H3 API Pricing & Provider Comparison:** [beatapi.io/blog/minimax-h3-api-pricing](https://beatapi.io/blog/minimax-h3-api-pricing)
- **MiniMax H3 Multimodal Reference Tutorial:** [beatapi.io/blog/minimax-h3-multimodal-reference-tutorial](https://beatapi.io/blog/minimax-h3-multimodal-reference-tutorial)
- **MiniMax H3 Prompt Guide:** [beatapi.io/blog/minimax-h3-prompt-guide](https://beatapi.io/blog/minimax-h3-prompt-guide)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **MiniMax H3 Max API:** [beatapi.io/minimax-h3-max-api](https://beatapi.io/minimax-h3-max-api)
- **BeatAPI Model Directory:** [beatapi.io/model](https://beatapi.io/model)
- **ComfyUI Custom Nodes:** [BeatAPI/minimax-h4-comfyui](https://github.com/BeatAPI/minimax-h4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-minimax-h4](https://github.com/BeatAPI/n8n-nodes-minimax-h4)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/minimax-h4-api](https://github.com/BeatAPI/minimax-h4-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).

export const SERVER_NAME = "beatapi-minimax-h4-mcp";
export const SERVER_VERSION = '1.1.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "minimax-h3";
export const MODEL_ENDPOINT = "/v1/videos/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/minimax-h3-api";

export const MODEL_SPECS = {
  "displayName": "MiniMax H4",
  "status": "watchlist",
  "watchlistNote": "MiniMax has not announced a public Hailuo / MiniMax H4 video API yet. This repository ships ready-to-run BeatAPI integrations targeting live **MiniMax H3** (`minimax-h3`), **MiniMax H3 Normal** (`minimax-h3-normal`), **MiniMax H3 Fast** (`minimax-h3-fast`), and **MiniMax H3 Max** (`minimax-h3-max`), with `BEATAPI_MODEL` overridable on Day 0.",
  "maker": "MiniMax (Hailuo AI)",
  "defaultModel": "minimax-h3",
  "supportedLiveModels": [
    "minimax-h3",
    "minimax-h3-normal",
    "minimax-h3-fast",
    "minimax-h3-max"
  ],
  "endpoint": "POST /v1/videos/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "480p",
    "768p",
    "1080p",
    "2K"
  ],
  "aspectRatios": [
    "16:9",
    "9:16",
    "1:1",
    "4:3",
    "3:4",
    "21:9",
    "adaptive"
  ],
  "duration": {
    "min": 4,
    "max": 30,
    "default": 5
  },
  "maxFrames": 2,
  "refs": {
    "images": 9,
    "videos": 3,
    "audios": 3,
    "audioRequiresVisual": true,
    "citationStyle": "@image1, @video1, @audio1"
  },
  "pricingSummary": "Live MiniMax H3 on BeatAPI: 480p $0.02/s ($0.16/8s) · 768p $0.03/s ($0.24/8s) · 1080p $0.047/s ($0.38/8s) · 2K $0.05/s ($0.40/8s)",
  "pricingTable": [
    {
      "tier": "480p (minimax-h3)",
      "rate": 0.02,
      "note": "$0.16 per 8s clip"
    },
    {
      "tier": "768p (minimax-h3)",
      "rate": 0.03,
      "note": "$0.24 per 8s clip"
    },
    {
      "tier": "1080p (minimax-h3)",
      "rate": 0.047,
      "note": "$0.376 per 8s clip"
    },
    {
      "tier": "2K (minimax-h3)",
      "rate": 0.05,
      "note": "$0.40 per 8s clip (up to 15s)"
    }
  ],
  "livePageUrl": "https://beatapi.io/minimax-h3-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/api-keys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}

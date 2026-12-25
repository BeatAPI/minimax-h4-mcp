export const SERVER_NAME = "beatapi-minimax-h4-mcp";
export const SERVER_VERSION = '1.2.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "minimax-h3";
export const MODEL_ENDPOINT = "/v1/videos/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/minimax-h3-api";

export const MODEL_SPECS = {
  "displayName": "MiniMax H3 (H4 preview)",
  "status": "watchlist",
  "watchlistNote": "H4 is in preview. All generation examples, limits and price estimates use H3.",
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
  "previewPageUrl": "https://beatapi.io/minimax-h4-api",
  "livePageUrl": "https://beatapi.io/minimax-h3-api",
  "modelsDirectoryUrl": "https://beatapi.io/model",
  "apiKeysUrl": "https://beatapi.io/dashboard/apikeys"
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

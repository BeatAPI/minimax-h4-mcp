import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { BeatApiClient, BeatApiError, type BeatApiTask, extractOutputUrl } from './client.js';
import { LIVE_PAGE_URL, MODEL_SPECS, SERVER_NAME, SERVER_VERSION, resolveModel } from './config.js';

const httpsUrl = z.string().url().startsWith('https://');
const resolutionEnum = z.enum(["480p","768p","1080p","2K"] as [string, ...string[]]).default("768p");
const ratioEnum = z.enum(["16:9","9:16","1:1","4:3","3:4","21:9","adaptive"] as [string, ...string[]]).optional();

function okJson(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function errJson(err: unknown) {
  if (err instanceof BeatApiError) {
    return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err.message, status_code: err.statusCode, error_code: err.errorCode, docs: LIVE_PAGE_URL }, null, 2) }] };
  }
  return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err instanceof Error ? err.message : String(err) }, null, 2) }] };
}

function summarize(task: BeatApiTask) {
  return {
    task_id: task.id,
    status: task.status,
    stage: task.stage,
    model: task.model,
    video_url: extractOutputUrl(task),
    poll_after_seconds: task.poll_after_seconds ?? 8,
    usage: task.usage,
    error: task.error ?? (task.error_message ? { code: task.error_code, message: task.error_message } : null),
  };
}

async function submit(client: BeatApiClient, payload: Record<string, unknown>, wait: boolean, timeout: number) {
  const created = await client.createTask(payload);
  if (!wait) {
    return okJson({ ...summarize(created), next_step: `Call minimax_h4_get_task with task_id="${created.id}".` });
  }
  return okJson(summarize(await client.pollUntilDone(created.id, timeout)));
}

export function createMcpServer(options?: { apiKey?: string; baseUrl?: string; localUploads?: boolean }): McpServer {
  const client = new BeatApiClient(options);
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.resource('minimax-h4-specs', 'minimax-h4://specs', async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(MODEL_SPECS, null, 2) }],
  }));

  const common = {
    model: z.string().optional().describe('Optional BeatAPI model ID override (defaults to minimax-h3).'),
    duration: z.number().int().min(4).max(30).default(5).describe('Duration in whole seconds (4–30).'),
    resolution: resolutionEnum,
    
    
    callback_url: httpsUrl.optional(),
    wait_until_done: z.boolean().default(false),
    timeout_seconds: z.number().int().min(15).max(1800).default(600),
  };

  server.tool(
    'minimax_h4_text_to_video',
    'Generate a 4–30s video from text via BeatAPI (MiniMax H4 watchlist · defaults to live minimax-h3).',
    { prompt: z.string().min(1).max(5000), aspect_ratio: ratioEnum, ...common },
    async (args) => {
      try {
        const payload: Record<string, unknown> = {
          model: resolveModel(args.model),
          prompt: args.prompt,
          duration: args.duration,
          resolution: args.resolution,
          ...(args.aspect_ratio ? { aspect_ratio: args.aspect_ratio } : {}),
          
          
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        };
        return await submit(client, payload, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'minimax_h4_image_to_video',
    'Animate a starting image (and optional end frame) into video via BeatAPI (minimax-h3).',
    {
      prompt: z.string().min(1).max(5000),
      first_frame_url: httpsUrl,
      last_frame_url: httpsUrl.optional(),
      aspect_ratio: ratioEnum,
      ...common,
    },
    async (args) => {
      try {
        const images = args.last_frame_url ? [args.first_frame_url, args.last_frame_url] : [args.first_frame_url];
        const payload: Record<string, unknown> = {
          model: resolveModel(args.model),
          prompt: args.prompt,
          images,
          duration: args.duration,
          resolution: args.resolution,
          ...(args.aspect_ratio ? { aspect_ratio: args.aspect_ratio } : {}),
          
          
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        };
        return await submit(client, payload, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'minimax_h4_reference_to_video',
    'Generate multi-modal reference video with up to 9 images, 3 videos, and 3 audio files (@image1, @video1, @audio1) via BeatAPI.',
    {
      prompt: z.string().min(1).max(5000),
      reference_images: z.array(httpsUrl).min(1).max(9).optional(),
      reference_videos: z.array(httpsUrl).min(1).max(3).optional(),
      reference_audios: z.array(httpsUrl).min(1).max(3).optional(),
      aspect_ratio: ratioEnum,
      ...common,
    },
    async (args) => {
      try {
        const hasImg = (args.reference_images?.length ?? 0) > 0;
        const hasVid = (args.reference_videos?.length ?? 0) > 0;
        const hasAud = (args.reference_audios?.length ?? 0) > 0;
        if (!hasImg && !hasVid) {
          throw new BeatApiError('Provide at least one visual reference (reference_images or reference_videos).', 400, 'missing_reference');
        }
        const payload: Record<string, unknown> = {
          model: resolveModel(args.model),
          prompt: args.prompt,
          ...(hasImg ? { reference_images: args.reference_images } : {}),
          ...(hasVid ? { reference_videos: args.reference_videos } : {}),
          ...(hasAud ? { reference_audios: args.reference_audios } : {}),
          duration: args.duration,
          resolution: args.resolution,
          ...(args.aspect_ratio ? { aspect_ratio: args.aspect_ratio } : {}),
          
          
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        };
        return await submit(client, payload, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );



  server.tool(
    'minimax_h4_get_task',
    'Check BeatAPI task status and retrieve the final MP4 URL by task_id (optional wait_until_done polling).',
    {
      task_id: z.string().min(1),
      wait_until_done: z.boolean().default(false),
      timeout_seconds: z.number().int().min(15).max(1800).default(600),
    },
    async (args) => {
      try {
        const task = args.wait_until_done ? await client.pollUntilDone(args.task_id, args.timeout_seconds) : await client.getTask(args.task_id);
        return okJson(summarize(task));
      } catch (e) { return errJson(e); }
    },
  );

  if (options?.localUploads !== false) {
    server.tool(
      'minimax_h4_upload_file',
      'Upload a local image, video, or audio file to BeatAPI POST /v1/files and get back a public HTTPS URL.',
      { file_path: z.string().min(1) },
      async (args) => {
        try { return okJson(await client.uploadFile(args.file_path)); } catch (e) { return errJson(e); }
      },
    );
  }

  server.tool(
    'minimax_h4_pricing_and_specs',
    'Inspect MiniMax H4 watchlist status, live BeatAPI minimax-h3 specs, and verified per-second pricing. Works without an API key.',
    {},
    async () => okJson(MODEL_SPECS),
  );

  return server;
}

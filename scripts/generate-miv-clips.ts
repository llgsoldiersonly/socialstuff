/**
 * Generate per-scene UGC clips for the MyInjuryValue car-accident ad
 * by sending each storyboard image + scripted dialog to a Fal.ai
 * image-to-video model with native audio (Veo 3 by default).
 *
 * Usage:
 *   FAL_KEY=... npm run generate:miv
 *   FAL_KEY=... npm run generate:miv -- --only hook       # one scene
 *   FAL_KEY=... npm run generate:miv -- --model veo3-fast # cheaper
 *   FAL_KEY=... npm run generate:miv -- --dry-run         # print plan, don't call API
 */

import { config } from "dotenv";
import { fal } from "@fal-ai/client";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

config();

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(SCRIPT_DIR, "..");
const PUBLIC_DIR = join(PROJECT_ROOT, "public", "miv-car-accident-ugc");
const SOURCE_DIR = join(PUBLIC_DIR, "source-images");
const CLIPS_DIR = join(PUBLIC_DIR, "clips");

type SceneId = "hook" | "problem" | "solution" | "cta";

type SceneSpec = {
  id: SceneId;
  sourceImage: string;
  outputClip: string;
  prompt: string;
  durationSeconds: 4 | 6 | 8;
};

const SCENES: SceneSpec[] = [
  {
    id: "hook",
    sourceImage: "scene-1.jpg",
    outputClip: "scene-1-hook.mp4",
    durationSeconds: 4,
    prompt:
      'Cinematic vertical UGC. The woman speaks directly to camera with confident, urgent street-reporter energy. She gestures naturally with her right hand. Crisp clear lip sync. She says: "Did you get in a car accident?" Behind her, a chaotic intersection: a red sedan and blue BMW with crumpled front ends, shattered glass on the pavement, police lights flashing, yellow caution tape, officers in the background. Late afternoon golden-hour light. Natural slightly handheld framing. No on-screen text. Just her voice and ambient street sound.',
  },
  {
    id: "problem",
    sourceImage: "scene-2.jpg",
    outputClip: "scene-2-problem.mp4",
    durationSeconds: 6,
    prompt:
      'Cinematic vertical UGC, medium close-up. Same woman, black fitted top, long dark wavy hair. She speaks directly to camera with serious, knowing expression. Subtle head movement, natural micro-expressions, sharp lip sync. She says: "Got hurt? The insurance company\'s job is to pay you as little as possible." Background is the same crash scene slightly out of focus, blue and red flashing police lights. Golden-hour rim light on her hair. No on-screen text. Ambient street sound only.',
  },
  {
    id: "solution",
    sourceImage: "scene-3.jpg",
    outputClip: "scene-3-solution.mp4",
    durationSeconds: 4,
    prompt:
      'Cinematic vertical UGC, medium close-up. Same woman framed slightly to the right of frame, leaving open space on the left for an on-screen graphic. She speaks with calm confidence, tilts her head slightly, gestures with an open hand toward the empty left side as if presenting something. Sharp lip sync. She says: "Find out what accidents like yours may be worth." Crash scene blurred behind her with police lights. Golden-hour light. No on-screen text in the video itself. Ambient sound only.',
  },
  {
    id: "cta",
    sourceImage: "scene-1.jpg",
    outputClip: "scene-4-cta.mp4",
    durationSeconds: 4,
    prompt:
      'Cinematic vertical UGC. Same woman, confident half-smile, points decisively at the camera with her right hand on the final beat. Clear, energetic lip sync. She says: "Go to MyInjuryValue dot com. Takes two minutes." Behind her, the crash scene at golden hour: red sedan, blue BMW with smashed fronts, shattered glass on the road, police lights, yellow caution tape. Natural slightly handheld framing. No on-screen text. Ambient sound only.',
  },
];

const MODELS = {
  veo3: "fal-ai/veo3/image-to-video",
  "veo3-fast": "fal-ai/veo3/fast/image-to-video",
} as const;

type ModelKey = keyof typeof MODELS;

const parseArgs = () => {
  const args = process.argv.slice(2);
  const out: { only?: SceneId; model: ModelKey; dryRun: boolean; force: boolean } = {
    model: "veo3",
    dryRun: false,
    force: false,
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--dry-run") out.dryRun = true;
    else if (a === "--force") out.force = true;
    else if (a === "--only") out.only = args[++i] as SceneId;
    else if (a === "--model") {
      const m = args[++i];
      if (!(m in MODELS)) {
        throw new Error(`Unknown model: ${m}. Options: ${Object.keys(MODELS).join(", ")}`);
      }
      out.model = m as ModelKey;
    }
  }
  return out;
};

const ensureDirs = () => {
  if (!existsSync(SOURCE_DIR)) mkdirSync(SOURCE_DIR, { recursive: true });
  if (!existsSync(CLIPS_DIR)) mkdirSync(CLIPS_DIR, { recursive: true });
};

const downloadToFile = async (url: string, dest: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
};

const uploadImage = async (localPath: string): Promise<string> => {
  const buf = readFileSync(localPath);
  const blob = new Blob([buf], { type: "image/jpeg" });
  const file = new File([blob], localPath.split("/").pop() ?? "image.jpg", {
    type: "image/jpeg",
  });
  return fal.storage.upload(file);
};

const generateScene = async (scene: SceneSpec, model: ModelKey, dryRun: boolean) => {
  const localImage = join(SOURCE_DIR, scene.sourceImage);
  const outputPath = join(CLIPS_DIR, scene.outputClip);

  if (!existsSync(localImage)) {
    throw new Error(
      `Missing source image: ${localImage}\n` +
        `Drop your reference image into public/miv-car-accident-ugc/source-images/ and retry.`,
    );
  }

  console.log(`\n[${scene.id}] -> ${scene.outputClip}`);
  console.log(`  source : ${scene.sourceImage}`);
  console.log(`  model  : ${MODELS[model]}`);
  console.log(`  length : ${scene.durationSeconds}s`);
  console.log(`  prompt : ${scene.prompt.slice(0, 120)}...`);

  if (dryRun) {
    console.log("  (dry-run, not calling Fal.ai)");
    return;
  }

  console.log("  uploading image...");
  const imageUrl = await uploadImage(localImage);

  console.log("  submitting to Fal.ai (this can take 1-3 minutes per clip)...");
  const result = await fal.subscribe(MODELS[model], {
    input: {
      image_url: imageUrl,
      prompt: scene.prompt,
      duration: `${scene.durationSeconds}s`,
      generate_audio: true,
      resolution: "1080p",
      aspect_ratio: "9:16",
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS") {
        const last = update.logs?.[update.logs.length - 1]?.message;
        if (last) process.stdout.write(`    .. ${last}\n`);
      }
    },
  });

  const data = result.data as { video?: { url?: string } };
  const videoUrl = data?.video?.url;
  if (!videoUrl) {
    throw new Error(`No video URL in Fal.ai response: ${JSON.stringify(result).slice(0, 400)}`);
  }

  console.log(`  downloading: ${videoUrl}`);
  await downloadToFile(videoUrl, outputPath);
  console.log(`  saved -> ${outputPath}`);
};

const main = async () => {
  ensureDirs();
  const args = parseArgs();

  if (!args.dryRun) {
    if (!process.env.FAL_KEY) {
      throw new Error(
        "FAL_KEY is not set. Add it to a .env file in the project root, or export it:\n" +
          "  export FAL_KEY=fal-... ",
      );
    }
    fal.config({ credentials: process.env.FAL_KEY });
  }

  const queue = args.only ? SCENES.filter((s) => s.id === args.only) : SCENES;
  if (queue.length === 0) {
    throw new Error(`No scene matched --only ${args.only}`);
  }

  for (const scene of queue) {
    const exists = existsSync(join(CLIPS_DIR, scene.outputClip));
    if (exists && !args.force) {
      console.log(`\n[${scene.id}] -> ${scene.outputClip}  (skipped, already exists; use --force to regenerate)`);
      continue;
    }
    await generateScene(scene, args.model, args.dryRun);
  }

  console.log("\nDone. Run `npm run dev` to preview, or `npm run render:miv` to export.");
};

main().catch((err) => {
  console.error("\n[generate-miv-clips] FAILED:", err.message);
  process.exit(1);
});

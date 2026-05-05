import { staticFile } from "remotion";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SCENE_DURATIONS_SECONDS = {
  hook: 3,
  problem: 4,
  solution: 4,
  cta: 4,
} as const;

export const TOTAL_DURATION_SECONDS =
  SCENE_DURATIONS_SECONDS.hook +
  SCENE_DURATIONS_SECONDS.problem +
  SCENE_DURATIONS_SECONDS.solution +
  SCENE_DURATIONS_SECONDS.cta;

export const COLORS = {
  yellow: "#FACC15",
  yellowSoft: "#FDE68A",
  green: "#22C55E",
  greenDeep: "#15803D",
  white: "#FFFFFF",
  scrim: "rgba(0, 0, 0, 0.55)",
  cardBg: "#0E0E10",
  cardBorder: "#27272A",
  cardMuted: "#A1A1AA",
} as const;

export type SceneId = "hook" | "problem" | "solution" | "cta";

export type SceneAsset = {
  id: SceneId;
  index: number;
  label: string;
  badge: string;
  sourceImage: string;
  clip: string;
  veoPrompt: string;
  durationSeconds: number;
};

const asset = (filename: string) =>
  staticFile(`miv-car-accident-ugc/${filename}`);

export const SCENES: SceneAsset[] = [
  {
    id: "hook",
    index: 1,
    label: "HOOK",
    badge: "1. HOOK · 0–3s",
    sourceImage: asset("source-images/scene-1.jpg"),
    clip: asset("clips/scene-1-hook.mp4"),
    durationSeconds: SCENE_DURATIONS_SECONDS.hook,
    veoPrompt:
      "Cinematic vertical UGC. The woman speaks directly to camera with confident, urgent street-reporter energy. She gestures naturally with her right hand. Crisp clear lip sync. She says: \"Did you get in a car accident?\" Behind her, a chaotic intersection: a red sedan and blue BMW with crumpled front ends, shattered glass on the pavement, police lights flashing, yellow caution tape, officers in the background. Late afternoon golden-hour light. Natural slightly handheld framing. No text. No music. Just her voice and ambient street sound.",
  },
  {
    id: "problem",
    index: 2,
    label: "PROBLEM",
    badge: "2. PROBLEM · 3–7s",
    sourceImage: asset("source-images/scene-2.jpg"),
    clip: asset("clips/scene-2-problem.mp4"),
    durationSeconds: SCENE_DURATIONS_SECONDS.problem,
    veoPrompt:
      "Cinematic vertical UGC, medium close-up. Same woman, black fitted top, long dark wavy hair. She speaks directly to camera with serious, knowing expression. Subtle head movement, natural micro-expressions, sharp lip sync. She says: \"Got hurt? The insurance company's job is to pay you as little as possible.\" Background is the same crash scene slightly out of focus, blue and red flashing police lights. Golden-hour rim light on her hair. No on-screen text. Ambient street sound only.",
  },
  {
    id: "solution",
    index: 3,
    label: "SOLUTION",
    badge: "3. SOLUTION · 7–11s",
    sourceImage: asset("source-images/scene-3.jpg"),
    clip: asset("clips/scene-3-solution.mp4"),
    durationSeconds: SCENE_DURATIONS_SECONDS.solution,
    veoPrompt:
      "Cinematic vertical UGC, medium close-up. Same woman framed slightly to the right of frame, leaving open space on the left for an on-screen graphic. She speaks with calm confidence, tilts her head slightly, gestures with an open hand toward the empty left side as if presenting something. Sharp lip sync. She says: \"Find out what accidents like yours may be worth.\" Crash scene blurred behind her with police lights. Golden-hour light. No on-screen text in the video itself. Ambient sound only.",
  },
  {
    id: "cta",
    index: 4,
    label: "CTA",
    badge: "4. CTA · 11–15s",
    sourceImage: asset("source-images/scene-1.jpg"),
    clip: asset("clips/scene-4-cta.mp4"),
    durationSeconds: SCENE_DURATIONS_SECONDS.cta,
    veoPrompt:
      "Cinematic vertical UGC. Same woman, confident half-smile, points decisively at the camera with her right hand on the final beat. Clear, energetic lip sync. She says: \"Go to MyInjuryValue dot com. Takes two minutes.\" Behind her, the crash scene at golden hour: red sedan, blue BMW with smashed fronts, shattered glass on the road, police lights, yellow caution tape. Natural slightly handheld framing. No on-screen text. Ambient sound only.",
  },
];

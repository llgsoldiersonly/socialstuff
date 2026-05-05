# socialstuff

Remotion repo for Legal Leads Group social video ads. Each ad lives in its own folder under `src/` and gets registered as a composition in `src/Root.tsx`.

## Ads in this repo

| ID | Folder | Length | Format |
| --- | --- | --- | --- |
| `MivCarAccidentUgc` | `src/miv-car-accident-ugc/` | 15s | 9:16, 1080×1920, 30fps |

---

## First-time setup

```bash
npm install
cp .env.example .env
# add your FAL_KEY to .env
```

## Local preview

```bash
npm run dev
```

Opens Remotion Studio at <http://localhost:3000>.

## Render to MP4

```bash
npm run render:miv
# -> out/miv-car-accident-ugc.mp4
```

---

## MyInjuryValue car-accident ad workflow

The ad uses **AI-generated talking-head clips with native audio** as its base footage, then overlays text + a payout-estimate phone card via Remotion.

### 1 — drop reference images

Save the three storyboard reference images into:

```
public/miv-car-accident-ugc/source-images/
  scene-1.jpg   # woman pointing at camera (used for HOOK + CTA)
  scene-2.jpg   # mid-shot, woman speaking
  scene-3.jpg   # mid-shot for SOLUTION beat (open space on left for phone card)
```

Once they're there, `npm run dev` will preview the ad with still-image fallbacks (Ken-Burns motion) so you can iterate on the text overlays without burning Fal.ai credits.

### 2 — generate the per-scene clips

Each scene is sent to **Veo 3 image-to-video** on Fal.ai with a scripted dialog prompt. Veo 3 generates the clip *and* the lip-synced voice in one shot — no separate VO step.

```bash
npm run generate:miv                       # all 4 scenes
npm run generate:miv -- --only hook        # one scene at a time
npm run generate:miv -- --model veo3-fast  # cheaper, lower quality
npm run generate:miv -- --dry-run          # print plan, no API calls
npm run generate:miv -- --only cta --force # regenerate (otherwise existing clips are kept)
```

Output: `public/miv-car-accident-ugc/clips/scene-{n}-{id}.mp4`

Veo 3 calls take **1–3 minutes per clip**. Cost runs roughly $1–$3 per 4–6 second clip at 1080p depending on the variant — so a full regeneration of all four scenes is meaningful spend. The script skips any scene whose clip already exists; pass `--force` to overwrite.

### 3 — preview the assembled ad

```bash
npm run dev
```

In Remotion Studio, pick `MyInjuryValue / MivCarAccidentUgc`. Each scene plays the generated clip (audio included) under a kinetic text overlay; Scene 3 also composites the green payout-estimate phone card.

### 4 — render the final MP4

```bash
npm run render:miv
```

---

## Project layout

```
src/
  Root.tsx                          # composition registry
  miv-car-accident-ugc/
    Composition.tsx                 # 15s top-level Series
    tokens.ts                       # FPS, dims, colors, scene specs, Veo prompts
    scenes/
      HookScene.tsx                 # 0–3s
      ProblemScene.tsx              # 3–7s
      SolutionScene.tsx             # 7–11s
      CtaScene.tsx                  # 11–15s
    components/
      SceneClip.tsx                 # Video if available, else Img w/ Ken Burns, else placeholder
      KineticText.tsx               # animated overlay (white + yellow highlight)
      PhoneCard.tsx                 # green-accent payout-estimate mockup for Scene 3
public/
  miv-car-accident-ugc/
    source-images/                  # YOU drop these (scene-1.jpg, scene-2.jpg, scene-3.jpg)
    clips/                          # generate:miv writes here
scripts/
  generate-miv-clips.ts             # Fal.ai image-to-video runner
```

## Tweaking the script / pacing

- **VO copy**: edit `prompt:` fields in `scripts/generate-miv-clips.ts` and re-run `npm run generate:miv -- --only <scene> --force`.
- **On-screen text**: edit the `segments` arrays in `src/miv-car-accident-ugc/scenes/*.tsx`. No regeneration needed; `npm run dev` hot-reloads.
- **Pacing**: edit `SCENE_DURATIONS_SECONDS` in `tokens.ts`. Total duration auto-recomputes.
- **Brand colors**: `COLORS` in `tokens.ts`.

## Adding a new ad to this repo

1. Create `src/<new-ad-name>/` with its own `Composition.tsx`, scenes, components.
2. Register the composition in `src/Root.tsx` under a `<Folder>`.
3. Drop assets in `public/<new-ad-name>/`.
4. Optionally add a generation script under `scripts/` and a `npm run generate:<id>` entry.

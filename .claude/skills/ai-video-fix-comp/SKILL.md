---
name: ai-video-fix-comp
description: Step-by-step compositing recipe for fixing AI-generated video output in CapCut Pro or Final Cut Pro. Covers warped logos/labels, identity drift, lip-sync mismatch, hand mutations, occlusion handling, texture shimmer, and brand-fidelity rescue. Use when the user says "fix the warping label", "comp this AI video", "the can text is breaking", "label looks wrong on frame X", "Higgsfield render came back with [problem]", or describes any production-readiness issue with an AI video render.
---

# AI Video Fix-Comp Recipe

Production-readiness recipe for AI-generated video output. Covers the post-production fixes that turn a "good render" into a "brand-safe ad." Editor-aware: routes between CapCut Pro and Final Cut Pro based on user input.

## Required inputs (always ask explicitly — never auto-load)

If any are missing, ask in one numbered batch:

1. **Source footage** — file path or description of the AI-generated video
2. **Specific problem** — what's broken? (warped logo, identity drift, lip sync, hand mutation, shimmer, occlusion, etc.)
3. **Editor** — CapCut Pro or Final Cut Pro (route accordingly)
4. **Brand-fidelity assets** — clean PNG of the logo/label/packaging if available (for compositing). If not, recommend sourcing from the brand's press kit.
5. **Time budget** — quick fix (under 30 min) vs. full pass (1–3 hrs). Affects which level of recipe to deliver.

## Decision tree: fix or regenerate?

Before going into post, evaluate. **Regeneration is cheaper than fighting in post for these cases:**

| Problem | Fix in post? | Regenerate? |
|---|---|---|
| Logo warps in 1–3 frames | ✅ paint-out | |
| Logo warps across most of clip | | ✅ regenerate with stronger brand-preservation prompt |
| Hand has 6 fingers in 2 frames | ✅ paint-out or mask | |
| Hand mutations across most of clip | | ✅ regenerate |
| Identity drift between shots | use Soul ID on next gen | ✅ regenerate with character lock |
| Lip sync slightly off | ✅ sync.so / latentsync pass | |
| Lip sync very off | | ✅ regenerate via Higgsfield Speak mode |
| Texture shimmer mild | ✅ Topaz Video AI smoothing | |
| Texture shimmer severe | | ✅ regenerate at higher resolution |
| Heavy occlusion of brand surface | | ✅ regenerate with different staging |

State this decision up front. Do not start a 90-minute comp on a clip that should be regenerated for $0.50.

## Asset prep checklist (do once, reuse forever)

Before any compositing:

1. **Clean brand asset PNGs** — transparent background, 2000px+ on long edge:
   - Front-facing logo/label
   - 3/4 left and 3/4 right angle variants if the product rotates
   - Full packaging shot if the carton/bottle/box is shown
2. **Source from:** brand press kit, official product photography, or render in Figma/Photoshop
3. **Save in:** `public/<project>/assets/brand-clean/` for reuse across renders
4. **Optional:** a clean still frame of the character's face (for face-restore if identity drift hits)

## CapCut Pro recipe (route here if user picks CapCut)

CapCut Pro's motion tracking is genuinely good enough for selfie-style UGC where the product moves but doesn't spin wildly. It's the right tool for most ad-grade fixes.

### Project setup
- New project → 9:16, 1080×1920, 30fps
- Import source footage
- Identify problem regions (mark in/out points where the issue appears)

### Logo / label warping fix

1. **Motion track** the brand surface
   - Select clip → **Video → Tracking** → **Object Tracking**
   - Draw tight bounding box around just the label region (not the whole product)
   - Hit **Track** → review path → manually keyframe-correct any drift
2. **Add overlay** — import clean label PNG above video clip on timeline
3. **Pin to track** — Animation → Custom → Linked to motion track → select the track from step 1
4. **Match lighting and integration** (this is the step that sells it):
   - **Opacity:** 88–92% (let underlying texture bleed through)
   - **Blend mode:** Multiply or Normal — A/B test
   - **Adjust → Brightness:** -5 to -15 to match ambient
   - **Adjust → Saturation:** -5 to -10 to match phone-camera look
   - **Adjust → Highlights:** -10 to soften over-bright label whites
   - **Effects → Gaussian Blur:** 0.5–1.0px to match camera DoF
   - **Effects → Grain:** 3–5% to match footage noise floor
5. **Handle occlusion** — when fingers/objects cross the label:
   - Add mask to overlay layer (rectangle or freeform)
   - Keyframe mask shape so overlay disappears where occluded
   - Skip this and you'll see the overlay floating over the finger — instant tell
6. **Add specular highlight pass** for 3D feel:
   - Second overlay layer: soft white blob, blend mode Screen, 30–50% opacity
   - Position over where window light naturally hits the product

### Identity drift fix
- Limited options in CapCut. Best path: extract bad frames → run face-restore in fal.ai (`face-restore` model) → drop fixed frames back over original via overlay with mask
- If drift is mild and only on 1–3 frames, **paint out** with a still from a clean frame: take a still from a good frame → drop it as overlay → mask + feather edges → only visible during bad frames
- If drift is severe, regenerate

### Hand mutation paint-out
- Extract still from a clean frame showing correct hand position
- Drop as overlay above bad frames only
- Mask the hand region with feathered edges (8–12px feather)
- This works for 2–4 frame fixes; longer than that, regenerate

### Lip-sync mismatch
- CapCut alone can't fix this. Pipe out:
  - Export problem section as MP4
  - Run through **sync.so** (web UI, $0.50–2 per fix) or **latentsync** on fal.ai
  - Re-import the corrected clip
  - Replace original section in timeline

### Texture shimmer / flicker
- **Effects → Stabilize** even if camera is steady (helps frame-to-frame consistency)
- **Adjust → Sharpen:** -10 to -20 to soften shimmer
- For severe cases: export and run through **Topaz Video AI** (Proteus model) → re-import

### Export
- 1080×1920, 30fps, H.264, 15+ Mbps
- No CapCut watermark (Pro tier)

## Final Cut Pro recipe (route here if user picks FCP)

FCP's native object tracker (10.6+) is more limited than CapCut's, but the color tools are better. For heavier tracking work, recommend mocha Pro or CoreMelt TrackX plugins.

### Project setup
- New library, new event, new 9:16 1080×1920 30fps project
- Import source footage

### Logo / label warping fix

1. **Motion track**
   - Select clip → **Video Inspector → Tracking** (or **Object Tracker** in toolbar, 10.6.6+)
   - Draw bounding box around label region
   - **Analyze** → review track
   - If native tracker fails, install **mocha Pro** ($$, gold standard) or **CoreMelt TrackX** (cheaper)
2. **Place clean label** — drag PNG to timeline above clip as connected clip
3. **Match the track** — select overlay → **Object Tracker → Match Move** → select tracked region
4. **Lighting / integration:**
   - **Compositing → Opacity:** 88–92
   - **Compositing → Blend Mode:** Multiply or Normal — A/B test
   - **Color → Color Wheels:** pull global wheel toward the warm cast of footage
   - **Color → Color Curves:** match black point and white point to underlying frame
   - **Effects → Gaussian Blur:** 0.5–1.0px
   - **Effects → Film Grain:** subtle, matched to footage
5. **Occlusion masking:**
   - Effects → Masks → Draw Mask on overlay
   - Keyframe mask shape across occlusion frames
   - FCP's mask keyframing is solid for this
6. **Specular highlight pass:**
   - Second overlay: soft white blob, Screen blend mode, 30–50% opacity

### Identity drift / hand mutation / lip-sync
- Same fall-out paths as CapCut: face-restore via fal.ai, paint-out from clean frame, sync.so for lip sync
- FCP integrates well with Motion 5 for more advanced masking work if needed

### Texture shimmer
- **Effects → Stabilization** even on steady shots
- Color → Sharpening: reduce
- For heavy shimmer: Topaz Video AI external pass

### Export
- **File → Share → Master File** → 1080×1920, H.264, high quality

## Surgical fix tools (when CapCut/FCP alone aren't enough)

Route these out as needed. Most are fal.ai endpoints or standalone web tools.

| Issue | Tool | Approx cost |
|---|---|---|
| Lip sync repair | sync.so or latentsync (fal.ai) | $0.50–2 per clip |
| Face restoration / identity stabilization | face-restore (fal.ai) | $0.10–0.50 per pass |
| Frame interpolation (smooth motion) | Flowframes or RIFE (fal.ai) | $0.20–0.80 |
| Upscaling / sharpening | Topaz Video AI (desktop) | $300 one-time |
| Inpainting / object removal | video-inpaint (fal.ai) | $0.30–1 per clip |
| Background replacement | RunwayML green-screen | $0.50–1 |

## Brand-fidelity rescue protocol (the most common ad failure)

This is the highest-leverage fix in this skill. AI video models warp typography. For brand-critical text, **plan for compositing from day one** — don't trust the model.

**Workflow:**
1. Generate scene with the *blank* or *generic* product version (or accept that the label may warp)
2. Composite a clean Diet Coke / Coca-Cola / [brand] label over the product surface in post
3. Track the surface, pin the clean label, match lighting
4. Mask occlusion frames
5. Result: label stays perfect across every frame regardless of model behavior

This is what production studios actually do. Bake it into the workflow, don't treat it as emergency repair.

## Expectation-setting (always state up front)

**Comp recipes work well for:**
- Product held mostly steady at chest/face height ✅
- Slow rotation, gentle wobble ✅
- Static carton/box in background ✅
- Single-axis motion ✅

**Comp recipes break down on:**
- Fast spinning product ❌ (need 3D track, AE territory)
- Heavy partial occlusion across multiple frames ❌
- Product passing in front of high-contrast moving background ❌
- Motion blur on the product ❌

If the render has any of those problem cases, **regenerate the shot** — cheaper than fighting it in post.

## Process

1. Gather inputs (source, problem, editor, assets, time budget). Ask once.
2. Run the **fix-or-regenerate** decision tree. State recommendation.
3. If fixing, route to CapCut or FCP recipe based on user's editor.
4. Walk through the relevant section of the recipe.
5. Note surgical tool fallouts (sync.so, fal.ai inpaint, Topaz) when relevant.
6. End with: "Test the export. If it still reads as 'AI', tell me the specific tell and we'll do another pass."

## Anti-patterns

- Recommending After Effects when the user already said CapCut/FCP
- Treating brand-fidelity comp as "advanced" — it's the standard workflow for ad work
- Suggesting 90-minute comps for fixes that should be 30-second regens
- Over-blending overlays so they wash out the underlying texture
- Ignoring occlusion masking (the #1 amateur tell)
- Forgetting the specular highlight pass (makes comps look 2D)

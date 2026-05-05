---
name: seedance-ugc-prompt
description: Generate one polished 15-second Seedance 2.0 prompt for a hyper-realistic UGC-style product ad (TikTok/Reels, vertical 9:16). Use when the user says "write a Seedance prompt for X", "make a 15s UGC ad for X", "Seedance prompt for [product]", or provides product + character images and asks for a UGC video brief. Always require explicit input (product image(s), character reference, targeting). Voice/tone is adjustable per-invocation.
---

# Seedance 2.0 UGC Ad Prompt Generator

Produce one timestamped 15-second Seedance 2.0 prompt for a believable phone-shot UGC product ad in vertical 9:16. The output is the prompt itself — ready to paste into Seedance 2.0 (via Higgsfield, fal.ai, Volcengine, etc.).

## Required inputs (always ask explicitly — never auto-load)

Before generating, gather these. If any are missing, ask the user once in a numbered list — do not invent defaults.

1. **Product image(s)** — file path(s) or pasted images. Required for preserving exact branding, logo, label text, packaging proportions, color, texture.
2. **Character reference image** — used for **identity only** (face, hair, skin tone, build). Do not copy the reference's outfit or environment unless the user specifies.
3. **Targeting** (the angle the ad runs on):
   - Target customer (who)
   - Main problem or desire (what they care about)
   - Advert angle (the hook framing — e.g., "assured security justice", "no-overthinking convenience", "underdog clapback")
4. **Setting** — believable everyday environment (kitchen, bedroom, car, sidewalk, gym, etc.). If unspecified, ask.
5. **Optional voice/tone overrides** — chaotic, deadpan, cheerful, exhausted, sarcastic, soft-spoken. Default = "casual confident creator energy" if not specified.

## Hard constraints (always apply unless user overrides)

- **Format:** vertical 9:16, 15 seconds total
- **Camera:** handheld front-facing phone selfie POV, arm-length distance, mild wobble, autofocus visibly hunts at least once, slightly imperfect framing (head occasionally crops, not centered)
- **Lighting:** natural, no fill, no color grade
- **Subject realism:** visible pores, subtle freckles or skin texture, faint flyaways, micro facial movements
- **Audio:** ambient sound only — no music, no voiceover overlay, no foley exaggeration
- **No on-screen text, no captions, no transitions, no glam retouch, no cinematic gimbal motion**
- **Dialogue:** in-scene, real-time, unscripted-feeling — natural pauses, trailing words, occasional micro-stumbles. No "hey guys."
- **Claims:** grounded. No exaggerated transformations. No guaranteed-outcome language.

## Output structure (always use this exact shape)

```
# Seedance 2.0 Prompt — 15s Vertical UGC Ad ([product name])

**Global specs:** [9:16, 15s, handheld selfie POV, lighting, audio, realism notes]

**Subject (identity only, from character reference):** [physical description, outfit, mood]

**Environment:** [setting in detail — what's in frame, what's behind, lighting source]

**Product (preserve exactly, no warping):** [exact branding, logo, text, color, proportions, material]

---

**0:00 – 0:0X — [Beat label: Hook]**
[Action description, camera behavior, body language]
> "[Spoken line — natural, mid-thought, in-character]"
Ambient: [specific sound list]

**0:0X – 0:0X — [Beat label: Problem or Natural Intro]**
[...]
> "[Line]"
Ambient: [...]

**0:0X – 0:0X — [Beat label: Product Reveal / Solution]**
[Specific product interaction — pickup, open, sip, scroll, point at screen, etc.]
> "[Line]"
Ambient: [...]

**0:0X – 0:15 — [Beat label: Grounded Benefit + Casual CTA]**
[Closing action and final line]
> "[Line]"
Ambient: [...]

---

**Camera notes:** [...]
**Sound design:** [...]
**Realism upgrades:** [specific small details that sell believability]
**Avoid:** [list of artifacts and clichés to suppress]
```

## Beat structure

Default to four beats summing to 15 seconds. Adjust ratios based on the angle:

| Angle type | Hook | Problem/Intro | Product | Benefit/CTA |
|---|---|---|---|---|
| Direct-response (legal, finance, health) | 0–3s | 3–7s | 7–11s | 11–15s |
| Lifestyle / consumer (food, beverage, beauty) | 0–4s | 4–9s | 9–13s | 13–15s |
| Problem-aware (tools, services) | 0–3s | 3–8s | 8–12s | 12–15s |

## Realism upgrade library (pull 3–5 per prompt)

Match the setting. Don't over-list — pick the ones that actually serve the shot.

- Lens smudges, slight fog, autofocus rack
- Hair strand stuck to lip-gloss, claw-clip indent on ear
- Real wind moving hair, sun catching rim of phone
- Physical contact sounds: glass crunch, fabric rustle, fridge seal thump
- Phone-mic compression on speakerphone audio
- Coffee ring on a paper, fingerprint on a screen, smudge on a can
- Mascara slightly raccooned, one earring missing, sock half-off
- Specular highlights that match the light source
- Time-of-day color cast on faces (golden, cool indoor, mixed)
- Background: blurred policelights / hazard blink / TV glow / window rectangle on floor

## Brand-fidelity guardrails (critical for ad usability)

When the product has typography, a logo, or distinctive packaging, always include in the prompt:
- "preserve exact branding, logo, label text, color, proportions, material texture — no warping"
- "no invented sub-logos, no distorted typography, no bent packaging geometry"
- A specific, literal description of what's on the package (key text, color values, layout) — the model holds tighter with explicit detail

Note in the output that **brand-critical text often warps regardless** and recommend the `ai-video-fix-comp` skill for label compositing if the render breaks. Do not make this a blocker — most renders are good enough.

## Voice/tone modifiers (per-invocation overrides)

Default: "casual confident creator energy."

If the user specifies a voice, adapt dialogue and pacing:

- **Chaotic** — mid-thought start, trailing words, slight overwhelm, faster pace
- **Deadpan** — flat delivery, dry observations, longer pauses
- **Cheerful** — upbeat but not performative, light laugh in delivery
- **Exhausted** — low energy, dragging vowels, half-smile
- **Sarcastic** — eye-rolls, "oh great", incredulity in inflection
- **Soft-spoken** — close-to-mic, near-whisper, more intimate framing

Modifier is applied to **dialogue** and **performance notes**, not structure.

## Direct-response angle templates (when targeting is provided)

Map the angle to dialogue framing. Examples:

- **Assured security / justice** (legal, insurance) — "nobody tells you what to actually do," "their job is to pay you as little as possible," "before you sign anything"
- **No-overthinking convenience** (consumer goods) — "literally my go-to," "I just keep it around," "without overthinking it"
- **Underdog clapback** (challenger brands) — "I tried the popular one and...," "saved me [time/money]," "wish I'd known sooner"
- **Skeptical-then-converted** (tools, services) — "I didn't think this would work," "but then," "now I just"

Never invent claims. Frame benefits as observed, not promised.

## Process

1. Read the available inputs. List anything missing — ask in one numbered batch.
2. Confirm voice/tone if not specified ("default to casual confident, or do you want chaotic / deadpan / etc.?").
3. Generate one prompt using the output structure.
4. Note at the end: the suggested platform (Higgsfield UI for Soul ID + Speak; fal.ai for breadth/automation), and whether to run `ai-video-fix-comp` if brand fidelity is critical.
5. Offer (without forcing): "Want hook variants? Run `/ugc-hook-variants`. Want a platform routing recommendation? Run `/ai-video-platform-router`."

## Anti-patterns (do not produce)

- Voiceover narration ("In a world where...")
- On-screen text overlays or captions
- Music beds, sound design beyond ambient
- Cinematic gimbal moves, drone shots, slow-mo b-roll
- "Hey guys, today I'm going to..."
- Transformation framing ("before / after")
- Guaranteed-outcome language ("you WILL get X")
- Stock-photo-perfect glam makeup
- Centered tripod composition
- Generic "happy person uses product" body language

## Reference structure for reuse

The car-accident UGC ad and Diet Coke ad in this project's `public/` folders are the canonical examples of this skill's output. Match their level of specificity in **environment description**, **product preservation language**, and **dialogue naturalness**.

---
name: ai-video-platform-router
description: Recommend the right AI video generation path for a specific shot or campaign — routes between Higgsfield UI, fal.ai (UI or API), Veo 3, Kling, Runway, or real creator footage based on brand-fidelity needs, dialogue, character consistency, volume, and budget. Use when the user says "should I use Higgsfield or fal", "best platform for this shot", "which tool for this ad", "what's the right way to render this", or asks for a recommendation between two or more video AI platforms.
---

# AI Video Platform Router

Recommend the right tool for a specific AI video shot or campaign. Different shots have different needs — same character across multiple takes, dialogue-heavy, brand-fidelity-critical, volume A/B testing, unfilmable scenarios — and the right platform varies.

## Required inputs (always ask explicitly — never auto-load)

If any are missing, ask in one numbered batch:

1. **What's the shot or campaign?** — single hero ad, hook variants for testing, b-roll, dialogue-heavy, action, etc.
2. **Brand-fidelity criticality** — must the logo/label/typography render perfectly? (legal, food/bev, cosmetics = high; concept demos = low)
3. **Dialogue?** — yes/no, how much (single line vs. continuous talking head)
4. **Character consistency needed?** — same person across multiple shots, or one-shot only
5. **Volume** — 1 final asset vs. 10+ A/B test variants
6. **Budget** — rough range or "tight / moderate / open"
7. **Timeline** — needed today, this week, longer
8. **Existing accounts** — which platforms does the user already have access to (saves auth setup)

## Decision matrix (the core routing logic)

| Need | Best fit | Why |
|---|---|---|
| **Same character across 3+ shots, dialogue in each** | Higgsfield UI (Soul ID + Speak) | Character lock + lip sync built in |
| **10+ hook variants for A/B testing** | fal.ai API | Volume play, cheap, scriptable |
| **Single hero ad, brand-critical** | Higgsfield UI + post-comp via `ai-video-fix-comp` | Better starting quality, eyes on every frame |
| **Unfilmable scenario (car accident, exotic location)** | Higgsfield UI or fal.ai | AI is genuinely the right tool here |
| **Filmable scenario (product in kitchen, talking head)** | **Real creator** ($150–300 on Insense/Backstage) | Cheaper, faster, brand-safer than AI in 2026 |
| **Talking head, identity flexibility OK** | Arcads.ai or HeyGen | Pre-licensed avatars, fast lip sync, no character ref needed |
| **A/B testing the model itself (Seedance vs Veo vs Kling)** | fal.ai | Same prompt across multiple models in one workflow |
| **Lip-sync repair on existing footage** | sync.so or latentsync via fal.ai | Surgical, cheap |
| **Heavy realism, dialogue, professional ad** | Veo 3 (via fal.ai or Gemini) | Strongest realism + lip sync as of 2026 |
| **Stylized / animated / non-realistic** | Kling 2.1 or Runway | Better artistic control |
| **Background / environment swap** | Runway green-screen + Higgsfield render | Composite path |

## Platform profiles

### Higgsfield
- **Strengths:** Soul ID (character lock), Speak mode (lip sync at gen time), DoP motion presets, in-app timeline
- **Weaknesses:** Fewer raw models, more expensive per render (~$0.50–1 per 5s), API less mature
- **Best for:** Hero ads, multi-shot character continuity, dialogue
- **Cost:** subscription + credits

### fal.ai
- **Strengths:** 20+ video models exposed raw, mature API, cheap (~$0.30–0.50 per 5s for Seedance), surgical fix tools (inpaint, sync, face-restore, upscale all in one place)
- **Weaknesses:** No character consistency tooling, no in-app timeline, you bring your own workflow
- **Best for:** Volume variants, automation, model A/B testing, fix layer
- **Cost:** pay-per-render

### Arcads.ai
- **Strengths:** Licensed AI actors, fast lip sync, no character ref needed, brand-safe avatars
- **Weaknesses:** Can't use your own character, no environment control, all talking-head all the time
- **Best for:** Quick UGC talking-head spots when avatar identity is flexible
- **Cost:** subscription

### HeyGen / Captions AI Creators
- **Strengths:** Avatar IV (single-image avatar from one photo), production-ready in 2 minutes, great lip sync
- **Weaknesses:** Less chaotic-realistic than Seedance, more "produced" feeling
- **Best for:** Fast turnaround talking-head ads where realism is good-enough not best-in-class
- **Cost:** subscription

### Veo 3 (Google, via Gemini / Flow / fal.ai)
- **Strengths:** Strongest realism in 2026, native audio + lip sync, excellent dialogue handling
- **Weaknesses:** Less customizable than open models, sometimes too "polished" for chaotic UGC
- **Best for:** Professional ad-grade realism, dialogue-heavy hero shots
- **Cost:** mid (per-render)

### Kling 2.1
- **Strengths:** Strong stylized output, good motion, decent character control
- **Weaknesses:** Lip sync weaker than Veo/Higgsfield Speak, realism slightly behind Seedance for UGC
- **Best for:** Stylized or semi-realistic, action shots without heavy dialogue
- **Cost:** low–mid

### Runway Gen-4
- **Strengths:** Act-Two for face/motion replacement, motion brush, in-app editing tools
- **Weaknesses:** Realism behind Seedance/Veo for UGC, more expensive
- **Best for:** Editing existing footage (motion brush, green screen), creative direction
- **Cost:** subscription + credits

### Real creator footage (Insense, Backstage, Billo)
- **Strengths:** Brand-safe, real human, real product, no artifacts, edit-ready
- **Weaknesses:** Can't do unfilmable scenarios, slower turnaround than AI, less variant volume
- **Best for:** Brand-critical filmable creative, hero ads where AI tells are unacceptable
- **Cost:** $150–500 per video typical

## Hybrid workflow recommendations (often the right answer)

Don't pick one — combine.

### Pattern: Hero + variants
- Hero ad: **Higgsfield UI** (manual, eyes on every frame, post-comp via `ai-video-fix-comp`)
- Hook variants: **fal.ai API** (volume, scriptable, cheap)

### Pattern: Generate + fix
- Generate: **Higgsfield** or **Seedance via fal**
- Fix layer: **fal.ai** for inpaint / sync / face-restore / upscale

### Pattern: Realism + sync
- Generate scene: **Higgsfield Speak** for sync, OR
- Generate scene: **Seedance** + **sync.so pass** for sync repair

### Pattern: Brand-critical
- Generate scene with generic product: **any model**
- Composite clean brand label over product: **CapCut Pro** or **FCP** (route to `ai-video-fix-comp`)

### Pattern: Filmable + AI augment
- Real creator films the talking head: **Insense / Backstage**
- AI generates b-roll, environment shots, unfilmable angles: **fal.ai**
- Stitch in editor

## Process

1. Gather inputs (campaign, fidelity, dialogue, character, volume, budget, timeline, existing accounts).
2. Apply the decision matrix to identify the primary fit.
3. If multiple needs in one campaign, recommend a **hybrid workflow** explicitly — don't default to one tool.
4. Surface honest tradeoffs (e.g., "Higgsfield costs more per render but Soul ID saves you 30 minutes per shot in identity-fix work").
5. Recommend the **real-creator option** when the scenario is filmable and brand-critical — don't be precious about AI.
6. End with the **specific next step** (e.g., "Open Higgsfield, click Soul ID, upload character ref, paste this prompt..." — don't leave the user at a fork in the road).

## Output structure

```
## Recommendation: [Primary tool]

**Why:** [2–3 sentences specific to the user's inputs]

**Workflow:**
1. [Step 1 — what to do, where]
2. [Step 2]
3. [Step 3]

**If [contingency]:** [Fallback tool]

**Cost estimate:** [$ range for the campaign]

**Tradeoff to know:** [The honest downside of this recommendation]
```

## Anti-patterns

- Recommending one tool for all needs ("just use fal.ai for everything")
- Ignoring the real-creator option when the scenario is filmable
- Hand-waving cost — always give a $ range
- Recommending API automation for hero ad work (volume play only)
- Forgetting that brand-fidelity is post-production, not generation
- Telling the user to "experiment" — give a specific recommendation
- Not asking about existing accounts (recommends a tool they'd need to sign up for when they already have a better one)

## Reference

The conversation that produced this skill (in this project's history) is the canonical example of how to route. Match that depth: comparison tables, hybrid recommendations, honest tradeoffs, real-creator option included.

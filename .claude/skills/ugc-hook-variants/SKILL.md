---
name: ugc-hook-variants
description: Generate N chaotic hyper-realistic phone-camera hook ideas (default 10) designed to instantly stop scrolling on TikTok/Reels. Each hook is a 0–3 second pattern interrupt with a punchline line of dialogue, ambient sound only, and zero cinematic polish. Use when the user says "give me hooks for X", "chaotic hook ideas", "scroll-stopping openers", "10 hooks for [product]", or wants A/B test variants of an opening beat.
---

# UGC Hook Variants Generator

Produce N hook ideas in a structured table format. Each hook is the **opening 0–3 seconds** that plugs into a longer 15s ad. Hooks are designed to be A/B tested — you should be able to render 10 and pick the winner.

## Required inputs (always ask explicitly — never auto-load)

If any are missing, ask in one numbered batch:

1. **Product / service** — what's being sold (and any reference images for branding fidelity)
2. **Character reference** — face/identity for continuity across hooks
3. **Targeting** — audience + main problem/desire + advert angle
4. **Setting constraint** — anywhere believable, or specific environment (e.g., "her car", "her kitchen")
5. **Count** — default 10, accept 3–20
6. **Voice/tone override** — default "chaotic-real," accept any modifier from the seedance-ugc-prompt voice library

## What every hook must do

- **Stop the scroll in <1 second** — visual or audio pattern interrupt before any words
- **Feel raw and believable** — like an intercepted moment, not a produced ad
- **Begin with a strong pattern interrupt** — physics, motion, expression, or sound, not exposition
- **Include a punchline line of dialogue** — short, mid-thought, ends with a hook
- **Use ambient sound only** — no music, no foley, no VO
- **Avoid cinematic polish** — no gimbals, no glam, no captions
- **Match the character identity** — same person across all variants for testing consistency

## Pattern interrupt taxonomy (pull from this — vary across variants)

Don't repeat the same type more than twice in a set of 10.

1. **Physics intrusion** — phone fumble, drop-and-catch, flop onto couch, mid-pickup
2. **Mid-thought start** — already talking when frame begins, no "hi guys"
3. **Object reveal** — wrist, paper, screen, brace, bracelet held up before the face
4. **Eavesdropping** — speakerphone audio bleeds in before the speaker's reaction
5. **Friend cameo** — second voice off-frame asks "wait say that again"
6. **Footage-on-footage** — doorbell cam, security cam, screen recording playing on her phone
7. **Reaction-to-thing** — she's just received news/quote/offer and reacts
8. **Mirror selfie** — rearview, bathroom, store window — adds an angle
9. **Mid-action** — walking, pacing, sitting down, getting up
10. **Deadpan stare** — silence first, line lands second
11. **Repeat-on-camera** — friend asks her to "say it again," she rolls eyes and complies
12. **Receipt math** — calculator, screen tally, spreadsheet — numbers stacking

## Output format (use this exact structure for each hook)

Number them. Use a table or block-per-hook layout — block is more readable.

```
## [N]. "[Title]"
**Idea Summary:** [2 sentences — what happens in the 3 seconds]
**Why It Works:** [1–2 sentences — the psychological hook]
**Seedance Prompt:** [3-second prompt-ready paragraph: 9:16 vertical, environment, character description (identity only), product preservation, action beat, camera behavior, lighting, ambient mood]
**Spoken Line:** "[Short, mid-thought, punchline-ending dialogue]"
**Sound Design:** [Ambient layers — be specific. No music.]
**Realism Upgrades:** [3–5 small details that sell believability — smudges, micro-movements, off-screen sounds, etc.]
```

## Quality bar per hook

- **Title** — 2–4 words, descriptive of the visual not the message
- **Idea Summary** — describes the *3 seconds*, not the whole ad
- **Why It Works** — name the specific psychological mechanism (curiosity gap, social proof, eavesdropping, completion bias, etc.)
- **Seedance Prompt** — must be a *renderable paragraph*, not a vague concept. Include camera angle, lighting, environment, action, character identity reference
- **Spoken Line** — under 12 words. Ends on a hook (not a sentence period). Examples that work: "I'm sorry — *two thousand?*" / "Bro. *Bro.* Look at this." / "Day three. Insurance still hasn't called back."
- **Sound Design** — list 3–5 ambient layers. No music. No exaggerated foley.
- **Realism Upgrades** — small, specific, physical details that suggest the scene wasn't staged

## Cross-hook constraints (apply to the whole batch)

- Same character identity across all variants
- Same product (with same brand-fidelity language)
- Vary the **environment**, **pattern interrupt type**, and **emotional register**
- Don't repeat the same line of dialogue across variants
- Don't repeat the same setting more than twice
- Mix indoor/outdoor, day/night, alone/with-friend, calm/agitated

## Voice/tone modifiers (apply across the batch)

Default = "chaotic-real" (the canonical UGC tone — mid-thought, frustrated/excited, raw).

Override-aware variants:
- **Deadpan** — more silence, dryer punchlines, longer holds
- **Exhausted** — low energy, slower delivery, half-smiles
- **Sarcastic** — incredulous, "are you kidding me" energy
- **Cheerful** — upbeat but real (not performative)
- **Soft-spoken** — close-to-mic, almost-whisper, intimate framing

## Closing block (always include after the variants)

```
## Cross-Hook Notes (apply to all)
- **Format:** 9:16 vertical, 3-second open feeding the existing 15s structure, ambient audio only, no music, no VO, no on-screen text.
- **Camera:** Front-facing phone selfie unless noted. Visible autofocus hunting, lens smudges, real wobble.
- **Performance:** Mid-thought starts. Trailing endings. One-take energy. No "hey guys."
- **Avoid:** Ring lights, gimbal smoothness, color grade, captions, dramatic music swells, perfect makeup, transformation framing, guaranteed-money language.
```

End with a soft offer (don't force):
> Want me to pick the top 3 by predicted hook-rate and write the full 15-second Seedance prompts so you can shoot a 3-variant test? Use `/seedance-ugc-prompt` for that.

## Process

1. Gather inputs. Ask once for missing info.
2. Confirm count (default 10) and voice (default chaotic-real).
3. Generate variants, varying pattern-interrupt type and environment.
4. Apply cross-batch constraints (no setting >2x, no line repeats).
5. Output in block-per-hook format.
6. Append cross-hook notes block.
7. Offer follow-on skills.

## Anti-patterns

- "Hey guys, today I'm going to talk about..."
- Polished talking-head opens with no visual interrupt
- Music or sound-design swells
- On-screen text or captions in the open
- Generic settings ("a kitchen", "a room") — always be specific
- Repeating the same dialogue rhythm across variants
- Hooks longer than 3 seconds (that's an intro, not a hook)
- Promise-based language ("you'll get X if you...")
- Forced enthusiasm

## Reference

The 10 hooks generated for myinjuryvalue.com in this project's chat history are the canonical example. Match that level of specificity in environment, prop detail, and dialogue construction.

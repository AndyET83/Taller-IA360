---
name: kora-design
description: Use this skill to generate well-branded interfaces and assets for Kora, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

Key files:
- `README.md` — full system guide: context, content voice, visual foundations, iconography, open questions
- `colors_and_type.css` — all color tokens, type ramp, spacing, shadows, motion (import this first)
- `assets/` — logos (`kora-wordmark.png`, `kora-k-mark.jpg`), portraits (`andy-portrait.png`), palette references
- `ui_kits/marketing/` — marketing-site components (Nav, Hero, FeatureGrid, EpisodeStrip, CTA, Footer)
- `ui_kits/podcast/` — podcast-page components (PodcastNav, HostHero, EpisodeList, NowPlayingBar)
- `preview/` — swatch/specimen cards used in the design-system tab

Brand at a glance:
- Dark-first. Deep navy canvas (`#041328`). Never pure black.
- Signature blue → cyan gradient on the K mark and at most one emphasized element per view.
- Raleway SemiBold (600) for titles + Inter Regular (400) for body + JetBrains Mono for code/timestamps. Confirmed brand pairing.
- Lucide icons at 1.5px stroke — substitute until confirmed.
- Never: emoji in chrome, purple gradients, colored left-border cards, filled+outline icon mixing.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out of `assets/` and create static HTML files for the user to view. Import `colors_and_type.css` and use the semantic classes (`.k-h1`, `.k-body`, `.k-eyebrow`, `.k-grad-text`, etc.) plus the tokens (`var(--accent)`, `var(--bg-canvas)`, `var(--grad-k)`, …).

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand. The UI kit components are intentionally shallow (mostly cosmetic) — lift the visual patterns, not the implementations.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (audience, surface, content vs visuals vs interaction focus, how many variations), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

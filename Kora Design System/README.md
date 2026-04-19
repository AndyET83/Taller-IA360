# Kora Design System

> Bold, cinematic, dark-first brand system for **Kora** — a personal-brand ecosystem fronted by **Andy** (founder/host). The visual signature is a heavy geometric "K" with a blue-to-cyan gradient floating over deep navy, lit like a product keyshot.

![Kora wordmark](assets/kora-wordmark.png)

---

## Sources & Context

This system was built from a small set of uploaded visual assets. No codebase, Figma, or copy was provided, so many conventions (type, spacing, components) are **educated extrapolations** from the aesthetic DNA of the logos + color palettes. Flag any of these with the user for confirmation.

**Inputs:**
- `uploads/Kora Oficial.png` — horizontal wordmark on dark, gradient "K" + white "ora"
- `uploads/Podcast logo.jpg` — square "K" mark, vinyl-groove backdrop, podcast tile
- `uploads/90%.png` — portrait of Andy on blue seamless (founder / host)
- `uploads/AdobeColor-color theme_Kora OS Logo Skool.jpeg` — primary palette (deep navies + electric blue/cyan)
- `uploads/AdobeColor-Andy.jpeg` — secondary "human warmth" palette (navy + tan + rust) — for portrait-driven surfaces

**Derived products:** a single unified brand, but with two modes of expression we treat as surfaces in the UI kit:
1. **Kora Marketing Site** — hero-driven, cinematic, dark.
2. **Kora Podcast** — episode cards, audio player, host chrome.

A third surface ("Kora OS" app) is hinted at by the palette name but no UI source was given, so we omit it to avoid inventing. Flag if we should spec it.

---

## Index / Manifest

| File | What's in it |
|------|--------------|
| `README.md` | This file. Context, content, visual foundations, iconography. |
| `SKILL.md` | Agent-facing entry point; cross-compatible with Claude Code skills. |
| `colors_and_type.css` | All color tokens, type ramp, spacing, shadows, motion. |
| `assets/` | Logos, portraits, palette references. |
| `fonts/` | (empty — using Google Fonts substitutes; see below) |
| `preview/` | Design-system cards shown in the Design System tab. |
| `ui_kits/marketing/` | Marketing site kit (hero, nav, footer, feature grid). |
| `ui_kits/podcast/` | Podcast site kit (episode list, player, host bio). |

---

## Content Fundamentals

*No live product copy was provided.* The tone below is inferred from the visual register — cinematic, confident, product-launch energy — and the founder-brand context.

**Voice:** direct, declarative, a little mythic. Short sentences. Speaks to the reader as **you**. The brand says **we** sparingly; mostly it just states. No corporate hedging ("help you to perhaps consider"). No emoji in UI chrome or body copy.

**Casing:** Sentence case for everything except the wordmark itself ("Kora"). Buttons: sentence case ("Start listening", not "Start Listening"). Headlines: sentence case with optional ALL CAPS eyebrow labels tracked wide.

**Pronouns:** "You" (reader) and "I" (Andy, when speaking in first person on the podcast surface). "We" is rare and reserved for shipping/announcements.

**Rhythm:** Headlines are short — 4 to 8 words max. Subhead carries the detail. Body copy uses em-dashes over commas, and periods over semicolons.

**Examples** (illustrative — confirm with user):
- Hero: *"Build a life people listen to."* · Sub: *"The podcast and playbook for operators who do the work."*
- Feature eyebrow: `EPISODE 042` · Title: *"How Andy sold his first company."*
- CTA: `Start listening` · secondary: `Read the notes`
- Empty state: *"Nothing here yet. New episode every Tuesday."*

**Never:**
- Emoji in product chrome. (Allowed in social captions if needed, but not in the design system.)
- Startup-speak ("synergize", "leverage", "unlock").
- Exclamation marks in UI. The brand doesn't shout — the gradient does.
- Three+ adjectives stacked ("bold, innovative, powerful"). Pick one.

---

## Visual Foundations

### The signature
The thing that makes Kora look like Kora is **the gradient K on deep navy, lit from the upper-left with a soft grain/halo**. Everything radiates from this. When in doubt, reach for: deep navy background → gradient accent → lots of negative space.

### Colors
- **Backgrounds** are always dark. The canvas is near-black navy (`#041328`), surfaces step up subtly (`#081b38`, `#0f264d`) — **never** pure black, and **never** pure grey. The blue bias matters.
- **Primary action** is `#056CF2` (brand blue). Gradient fills (blue → cyan) are reserved for the logo, hero moments, and at-most-one emphasized element per view.
- **Warm accents** (`#D9A78B` tan, `#733A26` rust) come from the portrait palette and appear only on human/podcast surfaces — never in core product UI.
- **Semantic** success/warn/danger use tuned greens/yellows/reds; they must sit well on navy.

Full tokens live in `colors_and_type.css`.

### Typography
- **Display / headlines:** **Raleway SemiBold (600)**. Used at 24–112px. This is the confirmed brand display face.
- **UI & body:** **Inter Regular (400)**. Reliable, neutral, high screen legibility.
- **Mono:** JetBrains Mono. For timestamps, episode numbers, code.
- **Eyebrow labels** are 12px, uppercase, tracked wide (0.18em), and colored cyan — this is a strong recurring motif.
- **Gradient text** is used once per view, max. Usually on a single hero word.

**Type pairing (confirmed):** Raleway SemiBold for titles, Inter Regular for body. Loaded via Google Fonts. The Kora wordmark itself may still use a custom face — if so, provide the `.woff2` and we'll swap just the logo.

### Spacing & layout
- 4px grid. Primary rhythm is 8 → 16 → 24 → 48 → 96px.
- Generous negative space on marketing surfaces. Hero sections breathe: ~96–160px vertical padding.
- Content max-width: 1200px for marketing, 720px for long-form (podcast show notes).

### Backgrounds
- **Canvas:** solid deep navy, never a flat color alone — always paired with a subtle noise/grain texture OR a soft radial halo in the upper-left.
- **Hero backgrounds:** radial gradient (`--grad-hero-bg`) from slightly-lifted navy at the top fading to black-navy at the bottom. Often overlaid with the K mark at low opacity as a watermark.
- **Full-bleed imagery:** dark, desaturated-toward-blue, grainy. Portrait photography uses a tight vignette and blue backlight (see Andy portrait).
- **No repeating patterns.** No hand-drawn illustration. No emoji cards.
- **No purple gradients.** The gradient is always blue → cyan. Not blue → purple.

### Borders
- Default borders on dark: `rgba(255,255,255,0.08)` — nearly invisible hairlines.
- Strong borders: `rgba(255,255,255,0.14)`.
- Brand-accented borders (for focused/selected states): semi-transparent blue `rgba(5,108,242,0.55)`.
- **No colored left-border accent cards.** Ever.

### Shadows & elevation
- Shadows on dark are mostly **ambient drops** (`0 28px 60px -20px rgba(0,0,0,0.65)`) — they don't define elevation the way they do on light UIs. Surface tone does most of the work.
- The special elevation pattern is the **brand glow**: `0 0 28px rgba(7,152,242,0.35), 0 0 72px rgba(5,108,242,0.25)` — used on hero CTAs, active logo mark, now-playing state.
- Inner shadows (`inset 0 1px 0 rgba(255,255,255,0.06)`) add a subtle top-edge lift to cards and buttons — very common on this brand.

### Corner radii
- Default card radius: **16px** (`--r-lg`).
- Buttons: **12px** (`--r-md`).
- Pills / tags: **999px** (`--r-pill`).
- Avatars: full circle (`50%`).
- Large hero frames / panels: **24–32px** for a softer, premium feel.
- **Never** sharp 0px corners except in micro-UI (inline code, dividers).

### Cards
A Kora card is:
- `--bg-surface-2` (`#0f264d`) background, or a subtle linear gradient between two ink tokens.
- 1px inner-top highlight (`inset 0 1px 0 rgba(255,255,255,0.06)`) to catch "light".
- 1px border at `rgba(255,255,255,0.08)`.
- `--r-lg` (16px) radius.
- `--shadow-md` by default. Hover lifts to `--shadow-lg` and raises the card by 4px.

### Hover & press
- **Hover:** lighten surface by one step OR raise glow intensity (~140ms ease-out). Never change size. Buttons: subtly brighten accent + add glow.
- **Press:** scale(0.98) with a quicker 90ms transition. No color shift.
- **Focus:** 3px cyan ring at 35% alpha (`--ring-focus`). Always visible on keyboard.
- **Disabled:** 40% opacity, no hover.

### Transparency & blur
- Navigation bars use `backdrop-filter: blur(16px)` when scrolled, over a `rgba(8,27,56,0.72)` base.
- Modals use a `rgba(2,14,38,0.72)` backdrop with 20px blur.
- Glass surfaces are rare — used mainly for overlay chrome, not as a primary aesthetic.

### Animation & motion
- Easing is **always** `cubic-bezier(0.22, 1, 0.36, 1)` for exits/enters (`--ease-out`). Never linear. Never ease-in-out bouncy unless it's a success moment.
- Durations: 140ms micro, 240ms default, 400ms hero reveals.
- **No parallax scroll.** No elements that fly in from the sides.
- Hero gradient slowly breathes (scale 1 → 1.02 over 8s, ping-pong). Subtle.
- Page transitions: 240ms fade + 12px upward translate on enter.

### Layout rules
- Sticky top nav, 72px tall, transparent at top → backdrop-blur when scrolled.
- Footer is heavy, dark, and uses the wordmark large.
- Hero sections often have the K mark low-opacity (~8%) as a watermark in the lower-right or upper-right.
- Content is **always** left-aligned or centered. Never right-aligned for readability reasons.

---

## Iconography

**Approach:** Minimal, thin-stroke, geometric. Kora is too cinematic for colorful icons, emoji, or illustrated metaphors.

**System used:** [**Lucide**](https://lucide.dev/) — loaded from CDN (`https://unpkg.com/lucide@latest`). Stroke width **1.5px**. Color inherits `currentColor`. Size defaults: 16, 20, 24.

**⚠️ Substitution flag:** No native icon set was provided with the source materials. Lucide was chosen as the closest match to the brand's clean, modern register. If the real product uses a different set (e.g. Phosphor, Heroicons, a custom set), please share and we'll swap.

**Rules:**
- **Never** emoji. Not in empty states, not in buttons, not in badges.
- **Never** multicolor icons. Mono only.
- **Never** filled + outlined in the same view — pick one style per surface. Default is outlined.
- Unicode chars allowed only for: bullet `·`, em-dash `—`, arrows `→` `↑`, and the play glyph `▶`.
- The K-mark logo itself (`assets/kora-k-mark.jpg`) doubles as an app icon / favicon.

**Logo lockup rules:**
- Minimum wordmark width: 80px.
- Clear space around the wordmark = the height of the "K" on all sides.
- Never stretch, skew, recolor (no pink Koras), or place on backgrounds lighter than `#1a3a6e` without the dark backing plate.

---

## Using This System

Import tokens into any HTML prototype:
```html
<link rel="stylesheet" href="colors_and_type.css" />
```

Then use semantic classes:
```html
<h1 class="k-h1">Build a life <span class="k-grad-text">people listen to</span>.</h1>
<p class="k-lead">The podcast and playbook for operators who do the work.</p>
<button class="kora-btn kora-btn-primary">Start listening</button>
```

See `ui_kits/` for full component implementations.

---

## Open Questions / Caveats

1. **Typography**: Raleway SemiBold + Inter Regular confirmed. The wordmark image itself may still be a separate custom face — flag if so.
2. **Iconography**: Is there a specific icon set used in the product? Lucide is a placeholder.
3. **Kora OS**: Is there an "app" surface beyond marketing + podcast? No UI was provided.
4. **Copy voice**: No real marketing or podcast copy was shared — the tone guide is inferred. Please share any existing site/podcast page copy to tighten this.
5. **Podcast name**: Is the podcast called "Kora", or does it have its own name? Using "Kora Podcast" as a working label.

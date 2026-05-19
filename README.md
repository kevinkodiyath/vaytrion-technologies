# Vaytrion Design System

**Parent company:** Vaytrion · **Flagship product:** Aegis Graph
**Style direction:** Wiz‑inspired — optimistic, magical, confident. Not fear‑based.
**Primary domain:** vaytrion.com · Contact: `kevin.k@vaytrion.com`

---

## 1. Company context

**Vaytrion** is a cloud‑security company. Its first product, **Aegis Graph**, is a **multi‑cloud native remediation platform** — it doesn't just detect misconfigurations, it closes the loop with autonomous, graph‑aware fixes.

What the product actually does (from the v5.1 deck, March 2026):

- **Detect** — native scanner against AWS, Azure, GCP APIs. No agents, no SDKs.
- **Analyze** — graph engine computes *blast radius* before touching anything.
- **Remediate** — safe autonomous fixes with pre‑checks, rollback snapshots, global kill‑switch.
- **Explain** — every decision is explained in plain English with verifiable citations.

Core differentiator = **"We map before we touch."** Resources are nodes, dependencies are edges. A context‑weighted blast‑radius score decides whether a fix runs autonomously (0–3 nodes), needs conditional approval (4–10), or is manual‑only (11+).

### Products represented

| # | Product                     | Status | UI kit                                    |
| - | --------------------------- | ------ | ----------------------------------------- |
| 1 | Vaytrion marketing website  | Live   | `ui_kits/vaytrion-website/`               |
| 2 | Aegis Graph product app     | Live   | `ui_kits/aegis-graph-app/`                |

### Sources consulted

- **Pitch deck:** `uploads/aegis Graph.pptx` (v5.1, 14 slides, March 2026). Copy, product structure, and positioning were lifted directly from this.
- **Reference aesthetic:** wiz.io — royal‑blue + pink‑accent optimistic security brand, Inter type, generous whitespace, figurative/magical imagery, clean UI.
- **No codebase or Figma was provided.** All UI is built new against the deck's content and Wiz‑style visual language. If you (the user) have a codebase or Figma, attach it via the Import menu and we'll tune pixel fidelity.

---

## 2. Index (manifest of this folder)

```
README.md                     ← this file
SKILL.md                      ← agent‑skill entry point
colors_and_type.css           ← all CSS tokens (color, type, spacing, radius, shadow, motion)
assets/                       ← logos (SVG), cloud‑provider marks, deck imagery
  vaytrion-logo.svg
  vaytrion-logo-light.svg
  vaytrion-mark.svg
  aegis-graph-logo.svg
  aegis-graph-mark.svg
  aws.png, azure.png, gcp.png
  check.png, x.png
fonts/                        ← (empty — using Google Fonts; see Typography below)
preview/                      ← Design‑System tab cards (type, color, spacing, components, brand)
ui_kits/
  vaytrion-website/           ← marketing site click‑thru (Home, Product, Pricing, Docs)
  aegis-graph-app/            ← product app click‑thru (Graph, Findings, Audit, Settings)
```

---

## 3. Content fundamentals

**Voice.** Declarative, matter‑of‑fact, quietly confident. Security‑adjacent brands often lean on fear — Vaytrion does the opposite. It states what is true and moves on.

**Rhythm — short declarative sentences, often in pairs.**
> *Your CNAPP detects 4,857 misconfigurations. Your team fixes them one by one. That's not a security program. That's a backlog.*
> *Four steps. Fully autonomous.*
> *One scanner. Every major cloud.*

**Casing.** Sentence case for most body and UI. **ALL‑CAPS eyebrows** (tracked +14–16%) for section labels: `THE PROBLEM`, `CORE DIFFERENTIATOR`, `AUDIT TRAIL`. Product name is always **Aegis Graph** (both words capitalized). Parent is **Vaytrion** (always lowercase in the wordmark, sentence‑cased in body prose).

**Pronouns.** Second person for the customer (*your* cloud, *your* VPC). First‑person plural for the brand (*we* map before we touch). Never "I".

**Numbers & metrics.** Bold, specific, mixed into sentences without ceremony: `72%`, `287 hours / month`, `< 5ms`, `$0.10 per scan`, `$30K–$100K+/yr`. Prefer `en dashes` for ranges.

**Tone words.** Autonomous (not automated). Safe. Verifiable. Grounded. Native. Direct. Reversible. *Never* "revolutionary", "cutting‑edge", "next‑gen".

**Emoji.** **Never** in product, docs, marketing, or logos. Iconography only.

**Examples in use.**
- Hero: *Detect. Analyze. Remediate. Explain.* (four words, periods, no CTA shouting)
- Feature eyebrow: `CORE DIFFERENTIATOR`
- Numeric proof: *`< 5ms` blast‑radius query time*
- Negative‑statement emphasis: *`NEVER` call OpenAI, Anthropic, or Google APIs* (signal word in caps, rest sentence‑cased)

---

## 4. Visual foundations

### Colors

- **Brand primary — Shield Blue `#3A55F2`** (scale 50–900). Trust + wisdom, Wiz‑adjacent royal‑blue family. Used for primary actions, links, logo gradient stop A.
- **Product accent — Graph Violet `#B45EFF`**. Pairs with Shield Blue in the Aegis gradient; used for Aegis‑specific chrome, node highlights, motion.
- **Signal Pink `#FF4D8D`.** Energetic callouts and pills (the optimism note).
- **Ink scale (`--ink-0` → `--ink-950`).** Warm‑cool ebony neutrals. `--ink-900 #0B1020` is the primary dark background.
- **Semantic:** `--green-500 #22C483` (safe / auto‑fix), `--amber-500 #F5A524` (conditional), `--red-500 #F4484B` (manual / halt), `--cyan-500 #36C5F0` (info).

**Color vibe of imagery.** Cool, confident, slightly magical. No warm grain. No stock photography of people in suits. Graph renders use violet↔blue gradients against ebony. Backgrounds on hero sections use dark ebony with a **mesh radial gradient** (blue + violet + a faint pink radial in the lower‑right) and a faint 48px grid overlay.

### Typography

- **Display — `Instrument Serif`** (Google Fonts). Used for hero numerics and occasional editorial display. Italic allowed sparingly.
- **UI / body — `Inter`** (Google Fonts). 400/500/600/700/800. Default for everything.
- **Mono — `JetBrains Mono`** (Google Fonts). Code, ARNs, IDs, audit‑trail entries.
- Tracking: `-0.02em` on display, `-0.01em` on h2/h3, `+0.14em` tracked uppercase on eyebrows.

> **Font substitution flag:** No custom web‑font files were provided. Inter, Instrument Serif, and JetBrains Mono are pulled from Google Fonts as the closest open equivalents to a Wiz‑class stack. **Ask:** if Vaytrion has licensed display/body fonts, drop the `.woff2` files in `fonts/` and replace the `@import` at the top of `colors_and_type.css`.

### Spacing

4px base grid. Tokens `--space-1` (4) through `--space-32` (128). Section vertical rhythm on marketing is `--space-24` (96px). Card inner padding is typically `--space-6` (24px).

### Radius

- Cards: `--radius-lg` 14px
- Inputs / buttons: `--radius-md` 10px
- Pills / chips: `--radius-pill`
- Hero surfaces / big feature panels: `--radius-2xl` 28px

### Shadows

Soft, cool, realistic:
```
--shadow-sm   subtle card lift
--shadow-md   default card
--shadow-lg   hovered card / menus
--shadow-xl   modals / popovers
--shadow-glow brand‑blue ring — reserved for primary CTAs + focus
```

### Backgrounds & textures

- **Light surfaces:** pure white `--ink-0` or `--ink-25`; never flat grey.
- **Dark surfaces:** ebony `--ink-900` with the `.ds-mesh` radial gradient + `.ds-grid-lines` overlay for hero / product shots.
- **No hand‑drawn illustrations. No repeating patterns.** The single accepted "texture" is the grid + mesh gradient pair.
- **Full‑bleed imagery** only when showing product screenshots or the graph itself.

### Animation

- Easing: `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)` for entries; `--ease-inout` for state toggles.
- Durations: `--dur-fast 140ms`, `--dur-base 220ms`, `--dur-slow 420ms`.
- **No bounces.** No rubber‑band. Everything settles with a confident out‑curve.
- Graph visualizations: node pulses at 2.4s loop, edges draw in with a stroke‑dashoffset animation.

### Hover & press states

- **Button hover:** background shifts one token darker (`500 → 600`) + subtle `translateY(-1px)`.
- **Button press:** `translateY(0)` + `filter: brightness(0.95)`.
- **Card hover:** `--shadow-md → --shadow-lg`, border `--ink-100 → --ink-200`.
- **Link hover:** underline reveals (CSS `text-underline-offset: 4px`).
- Never shrink on press (no iOS‑style squish). No opacity dimming — always color/shadow.

### Borders

1px hairlines in `--ink-100` default, `--ink-200` on hover/strong. Inside dark surfaces, `rgba(255,255,255,0.08)`. No double borders.

### Transparency & blur

- Sticky site nav uses `backdrop-filter: blur(14px)` + `rgba(255,255,255,0.72)` on light, `rgba(11,16,32,0.72)` on dark.
- Modals dim with `rgba(11,16,32,0.55)` + 6px blur.
- **No frosted glass cards.** Blur is reserved for nav + overlays.

### Layout rules

- Fixed top nav, 64px tall.
- Max content width 1200px (wide 1360px).
- Section vertical rhythm: 96–128px on marketing, 24–32px in product.
- Product app = 256px sidebar + fluid main + optional 320px right rail.

### Cards

- Background `--surface` white, border `1px var(--ink-100)`, radius `--radius-lg` 14px, shadow `--shadow-sm`, padding 24px.
- "Feature" cards on dark bg: `rgba(255,255,255,0.04)` + `1px rgba(255,255,255,0.08)` + 14px radius. Optional violet/blue edge‑glow on hover.

---

## 5. Iconography

**System used:** [Lucide](https://lucide.dev) via CDN. Stroke 1.75px, 20×20 default in UI. Lucide's line style matches the clean, confident voice — no duotone, no fills, no cartoonish corners.

- **How to use:** `<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"> … </svg>` — or `<i data-lucide="shield"></i>` + the Lucide web runtime.
- **Typical icons in this product:** `shield`, `shield-check`, `activity`, `network`, `git-branch`, `cloud`, `lock`, `key`, `alert-triangle`, `check-circle-2`, `x-circle`, `circle-dot`, `sliders-horizontal`, `eye`, `arrow-right`, `chevron-right`, `play`, `pause`, `power`, `rotate-ccw`, `file-text`, `terminal`.
- **Cloud provider marks** (from the deck) are raster PNGs in `assets/`: `aws.png`, `azure.png`, `gcp.png` — full‑color originals + `*-mono.png` grey variants for muted rows.
- **Emoji:** never used in product or marketing. Never substitute an emoji for a Lucide icon.
- **Unicode as icon:** reserved for decorative numerals (`01`, `02`, …) in editorial section intros — never for UI affordance.
- **Custom SVGs:** logos only (`vaytrion-*`, `aegis-graph-*`). Do not hand‑draw new SVG illustrations; treat the graph visualisation itself as the hero "illustration."

**Flag:** Lucide is a close‑weight substitute for the line iconography implied by the deck. If Vaytrion has a licensed icon pack, drop it in `assets/icons/` and swap the CDN reference in each UI kit's `index.html`.

---

## 6. Index of UI kits & previews

- **`preview/`** — ~20 cards registered in the Design‑System tab. Split into **Type**, **Colors**, **Spacing**, **Components**, **Brand**.
- **`ui_kits/vaytrion-website/`** — marketing site; see its local README.
- **`ui_kits/aegis-graph-app/`** — product app; see its local README.

---

## 7. Open questions / things to confirm

- Licensed font files (Inter / serif display / mono) — confirm or drop `.woff2` files in `fonts/`.
- Cloud‑provider logo permissions (AWS / Azure / GCP) — raster marks pulled from the deck are for product context use.
- Aegis Graph app navigation — assumed from the deck's feature inventory; not sourced from a live codebase.

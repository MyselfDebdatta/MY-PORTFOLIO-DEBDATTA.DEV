# Theme Lab — 00 Brief

**Status:** exploration only · no app code touched
**Scope:** define one fused visual theme for the portfolio, then spec it.
**Owner:** Debdatta Panda · audience: recruiters, hiring managers, senior engineers.

---

## 1. Why this exists

The current site has a distinct cyber/neon identity (Orbitron, teal + purple + pink glows, WebGL canvas, glass panels). It is memorable but it optimizes for "cool demo" more than "senior engineer I want to interview." The goal is not to sand off the personality — it is to **re-point the personality at hiring signal**.

North star sentence:

> A portfolio that reads like a well-made product: editorial clarity first, a restrained "personal OS" shell for personality, and craft moments that reward attention without ever taxing it.

## 2. The blend we are aiming for

| Source | Share | What we take |
|---|---|---|
| **A. Editorial Product Engineer** | ~65% | Light-first premium typography, generous whitespace, one accent, magazine-grade case studies, bento proof strip, résumé timeline, command palette, calm motion |
| **B. Neo-OS / Spatial** | ~25% | The *shell*: slim glass dock, window-like project surfaces, 2–3 live widgets (GitHub, local time, status), Spotlight-style palette. No full desktop metaphor |
| **C. Creative Lab** | ~10% | One or two restrained signature moments: an ink-wipe type reveal, a fine-pointer-only trace. No WebGL scene on the critical path |

**Rule of thumb:** if a B or C idea does not make the hiring case stronger or the craft more legible, it does not ship.

## 3. Hard constraints (non-negotiable)

- **Light-first, dark equal.** Dark mode is a true peer, not an inversion hack. No `!important` override layer.
- **WCAG 2.2 AA.** Body ≥ 4.5:1, large text ≥ 3:1, non-text UI ≥ 3:1. Visible focus ring on every interactive element.
- **`prefers-reduced-motion` honored everywhere** — including intro, marquee, typewriter, pointer effects, scroll reveals.
- **Mobile-first, touch-safe.** No hover-only actions. All hover affordances have tap equivalents.
- **Performance budget.** No heavy WebGL by default; any canvas is opt-in and lazy. Pointer effects gated to `(pointer: fine)` + motion allowed. Images lazy-loaded with fixed aspect ratios. Fonts: max 2 new families, self-hosted, `font-display: swap`.
- **Content and features preserved:** Hero, About, Journey, Tech Stack, Experience, Projects (+ modal), Achievements, Connect/Contact, Footer, Command Palette, i18n, theme persistence.
- **No new runtime dependency** for the theme itself. Framer Motion, Radix, Tailwind already cover it.

## 4. Success criteria

Design success (subjective, checked against mockup):
1. A recruiter understands *who, what, proof* within 10 seconds of the hero.
2. The page is readable with animations disabled and JavaScript-heavy accents stripped.
3. Light mode looks intentional at 9am; dark mode looks intentional at 11pm.
4. Exactly one accent hue carries emphasis; everything else is ink, paper, and one neutral.

Measurable success (checked in the build thread):
| Metric | Target |
|---|---|
| LCP (mobile 4G, mid-tier) | < 2.2 s |
| CLS | < 0.05 |
| JS added by theme layer | < 15 KB gzip |
| Contrast failures (axe) | 0 |
| Keyboard traps / unreachable actions | 0 |
| Interaction response (hover/press) | ≤ 200 ms perceived |
| Reduced-motion pass | all decorative motion removed, layout intact |

## 5. Non-goals

- No full desktop OS simulation (draggable windows, taskbar, boot sequence by default).
- No always-on 3D/WebGL hero.
- No second accent color, no rainbow gradients, no glow-as-decoration.
- No copy rewrite beyond light edits needed for layout (case-study structure can be added later).
- No implementation in this thread. `src/`, `index.html`, config, and assets stay untouched.

## 6. Decisions already made for this exploration

- **Retire Orbitron** as display face. It reads "gaming/cyber" and fights editorial credibility.
- **Keep JetBrains Mono** for metadata, labels, and numerals — it is already loaded and earns its place.
- **One accent**, chosen per direction below; the old teal/purple/pink trio is out.
- **Motion is a hierarchy tool**, not a decoration layer: 3 durations, 2 easings total.

## 7. Thread plan

1. `00-brief.md` — this document.
2. `01-directions.md` — three fused candidates + scoring.
3. `02-recommendation.md` — pick, reasoning, risks, build order.
4. *(after user choice)* `03-tokens.md` — full design tokens + component rules.
5. *(after user choice)* `mockup.html` — standalone light/dark mockup.
6. *(after user choice)* `04-dos-and-donts.md` — implementation guardrails.

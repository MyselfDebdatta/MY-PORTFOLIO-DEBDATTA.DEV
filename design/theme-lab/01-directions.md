# Theme Lab — 01 Three Fused Directions

Three candidates, each a genuine A+B+C fusion but with a different center of gravity. Palettes give hex + role; "planned ratio" means verify with a contrast checker before locking tokens.

Common typographic guardrail: **one display serif, one UI grotesk, JetBrains Mono for metadata.** No third family.

---

## Direction 1 — **Monograph**
*Editorial-first; the OS is only a shell.*

**One-liner:** A printed design monograph that happens to be interactive — cream paper, black ink, one vermilion accent, and a slim glass dock floating over it.

| Palette | Light | Dark | Role |
|---|---|---|---|
| Canvas | `#FAF7F1` | `#12100D` | Page ground |
| Surface | `#FFFFFF` | `#1B1815` | Cards, dock, modals |
| Ink | `#171310` | `#F4EFE7` | Headings, body |
| Ink muted | `#6A6157` | `#A79C8D` | Secondary text |
| Line | `#E3DCD0` | `#302B25` | Borders, rules |
| Accent (Vermilion) | `#B24328` | `#F07A55` | Links, active state, one CTA, numerals |
| Accent tint | `#F3E2DA` | `#3A211A` | Hover fills, selection, tags |

Accent is a warm print red: it survives on cream, reads as "editorial," and is far from the current neon teal. Planned ratios: accent-on-canvas ≥ 4.5:1 light, ≥ 4.5:1 dark; muted text ≥ 4.5:1.

**Type pairing**
- Display: **Instrument Serif** (400, italic for emphasis). Big, human, zero gimmick.
- UI/body: **Inter** (400/500/600), tight tracking at large sizes, 17px body.
- Metadata: **JetBrains Mono** (400/500) for eyebrows, dates, tech chips, index numerals.

**Layout system**
- 12-column grid, 1240px max, 8px base spacing, section rhythm 96/128/160.
- Asymmetric 7/5 splits for hero and case studies; full-bleed rules between sections.
- Section headers: mono eyebrow (`01 — WORK`) + 56–88px serif title + one-line dek, left aligned.
- Bento proof strip: 4 tiles (years, shipped projects, cloud/AI focus, awards) with serif numerals.

**Signature interaction**
- **Ink wipe on big type:** heading renders twice; the accent-colored copy is revealed by a radial clip following the pointer across the text. Pointer-fine + motion-allowed only; otherwise static.
- Nav: magnetic underline that snaps between items; dock collapses into a floating pill on scroll.

**Motion rules**
- 120 ms (state), 200 ms (hover), 320 ms (reveal), 560 ms (section entrance, once).
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` for entrances, `ease-out` for state.
- No parallax on text. No cursor trail by default.

**Recruiter signal:** *Senior product engineer who ships polished, readable work and has taste.* Highest clarity, lowest risk, ages extremely well.

**Risks:** can read "designer portfolio" rather than "AI/cloud engineer" if the proof strip and case-study metrics are weak. Wipe effect must degrade gracefully or it becomes a bug on touch.

---

## Direction 2 — **Panda OS**
*Spatial shell first; editorial content lives inside it.*

**One-liner:** A calm personal operating system — frosted window panels, a bottom dock, live status widgets, and an "ask my portfolio" command surface — rendered in daylight, not cyberpunk darkness.

| Palette | Light | Dark | Role |
|---|---|---|---|
| Canvas | `#EEF1F7` | `#0B0E16` | Desktop ground |
| Surface (glass) | `#FFFFFF / 72%` | `#141A28 / 68%` | Windows, dock |
| Ink | `#101528` | `#E9EDF8` | Text |
| Ink muted | `#5A6277` | `#9AA3B8` | Secondary |
| Line | `#D5DBE7` | `#28303F` | Window strokes |
| Accent (Cobalt) | `#2A46D8` | `#8FA2FF` | Active, links, focus |
| Accent tint | `#E3E8FF` | `#1E2A55` | Selected rows, chips |
| Status | `#1E7F52` / `#B45309` | `#6EE7A8` / `#F5B96B` | Live / build widgets only |

A cool, technical daylight palette — the "OS" read comes from structure, not neon. Status colors are **semantic only**, never decorative, so the one-accent rule holds.

**Type pairing**
- Display: **Inter Tight** 600/700 with -0.03em tracking (window titles, hero at 64–84px).
- Editorial accent: **Instrument Serif italic** for pull-quotes and the About lead — the one warm note.
- Metadata: **JetBrains Mono** for widget values, timestamps, command palette rows.

**Layout system**
- Fluid 1440 grid with 20px gutters; windows snap to a 4-column modular grid, 12px radius.
- Hero = one large "profile window" + two stacked widget windows. Section content opens as full-width "documents" with a breadcrumb-style label.
- Persistent bottom dock (icons + labels on hover/focus), safe-area aware on iOS.

**Signature interaction**
- **Dock + focus ring choreography:** hovering a dock item lifts it and previews its destination label; clicking scrolls with a window-like crossfade. `Cmd/Ctrl+K` opens a Spotlight palette with fuzzy sections, projects, links.
- Live widgets: GitHub contribution sparkline (cached, fails silently), local time in IST, "currently building" status. No layout shift while loading.

**Motion rules**
- 140/220/360 ms; spring only on dock (`stiffness 320, damping 30`), never on text.
- Windows crossfade + 8px rise; no 3D tilt on content.
- All widget motion pauses under reduced motion; numbers still update.

**Recruiter signal:** *This person builds interfaces and systems — memorable, technically fluent, product-minded.* Highest distinctiveness, but risks reading as a concept piece.

**Risks:** the desktop metaphor can bury content and hurt scanability; glass + blur is a performance tax on low-end mobile; "OS" can feel gimmicky if widgets are fake. Requires the strongest content discipline of the three.

---

## Direction 3 — **Plotter**
*Conventional editorial core; generative craft as a controlled accent.*

**One-liner:** A Swiss-grid portfolio with a pen-plotter alter ego — hairline generative drawings, oversized grotesk, and one acid accent used like a highlighter.

| Palette | Light | Dark | Role |
|---|---|---|---|
| Canvas | `#F5F3EC` | `#0D0E0B` | Page ground |
| Surface | `#FBFAF5` | `#161812` | Cards |
| Ink | `#141410` | `#F0EFE6` | Text |
| Ink muted | `#63645A` | `#A2A394` | Secondary |
| Line | `#DCDAD0` | `#2B2D24` | Rules |
| Accent (Acid olive) | `#3F5A12` | `#C8F04D` | Text-safe accent |
| Highlight | `#DDF26B` | `#3A4A12` | Marker blocks behind text |

Two-tone accent strategy: dark olive for text/links (AA on cream), acid lime only as a **block highlight** behind ink — never as small text on light.

**Type pairing**
- Display: **Bricolage Grotesque** 500–700, tight, slightly eccentric.
- Body: **Inter** 400/500.
- Meta: **JetBrains Mono**; section numbers set in mono at 12px, wide tracking.

**Layout system**
- Strict 12-col Swiss grid, visible hairline rules, 32px baseline, oversized numerals in margins.
- Projects as a numbered index (01–09) with generous rows and hover previews; case studies open as full pages/modals.
- Generative element: one SVG plotter drawing per section header, deterministic per section (no runtime randomness), or a trace that follows the pointer on the hero only.

**Signature interaction**
- **Plotter trace:** on fine pointers, a 1px accent line follows the cursor across the hero and fades after 600 ms; disabled on touch/reduced motion. Optionally a `<canvas>` grain overlay at 4% opacity.
- Hovering a project row reveals its cover in a fixed preview pane (desktop) or inline (mobile).

**Motion rules**
- 100/180/300 ms; linear-ish eases (`cubic-bezier(0.4, 0, 0.2, 1)`) for a mechanical feel.
- Reveals are clip-path wipes, not fades.

**Recruiter signal:** *Creative technologist with strong visual systems thinking.* Most unique, but the art can compete with the hiring argument.

**Risks:** highest distraction risk; generative art invites "why is this here?"; two-tone accent is harder to keep disciplined; more custom code and more places to break accessibility.

---

## Scoring

Weights reflect the brief: clarity first, then distinctiveness, then the hard constraints.

| Criterion (weight) | 1 · Monograph | 2 · Panda OS | 3 · Plotter |
|---|---|---|---|
| Recruiter clarity (30%) | **5** | 4 | 3 |
| Distinctiveness (20%) | 3 | **5** | **5** |
| Performance (20%) | **5** | 3 | 2 |
| Accessibility (15%) | **5** | 4 | 4 |
| Build effort, 5 = cheapest (15%) | 4 | 2 | 3 |
| **Weighted total** | **4.45** | 3.70 | 3.35 |

Reading: Monograph wins on the criteria that protect the hiring outcome. Panda OS wins on memory. Plotter wins on originality and loses on focus. The recommendation below is a **Monograph core with a Panda OS shell and one Plotter-grade moment** — it scores ~4.3 while recovering most of the memorability.

## What each direction teaches the final theme

| From | Keep | Discard |
|---|---|---|
| Monograph | Cream/ink palette, Instrument Serif display, ink-wipe reveal, bento proof, editorial section headers | Total absence of system personality |
| Panda OS | Slim dock, window-like project surfaces, live status widgets, Spotlight palette, crossfade navigation | Full desktop metaphor, heavy glass/blur, 3D tilt |
| Plotter | Hairline rules, oversized numerals, pointer trace gated to fine pointers, project index rows | Acid second accent, generative art per section, plotter-on-everything |

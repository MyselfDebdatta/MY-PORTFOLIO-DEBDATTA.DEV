# Theme Lab — 02 Recommendation

> **Amended: enhancement-first.** This document originally evaluated three directions and recommended Monograph OS as a full theme. That framing is superseded. The owner approved the Monograph OS *visual language*, not a full-page redesign. The deliverable is now a surgical, component-by-component enhancement of the existing portfolio — see [`05-enhancement-map.md`](./05-enhancement-map.md).
>
> The rationale, risk analysis, and guardrails below remain useful. Read every mention of "the final theme" or "build order" as "the enhancement layer" and "wave order". The full-page `mockup.html` has been replaced by a component sample sheet.

## Recommendation: **Monograph OS, applied enhancement-first**

> An editorial voice with a personal-OS shell, applied to the portfolio that already exists: warm paper/charcoal, cream ink, one vermilion accent, a serif display face, mono metadata, and hairline rules instead of glow. Craft is felt in typography and timing, not in effects.

This is **Monograph (Direction 1) as the visual language**, with **Panda OS (Direction 2) reduced to an optional shell detail**, and **one Plotter-ish moment** (the typewriter name, which already exists) as the signature. It is a deliberate 80/15/5 split, not a collage: every borrowed element has a job.

---

## Why this, and not a pure direction

**A pure Monograph rewrite** would score well in a design review and lose the one thing the current site already does — being memorable. The typewriter name, the 3D project carousel, the music control, and the certificate wall are real differentiators. Replacing them to fit a template would be a downgrade disguised as a redesign.

**Panda OS as a full shell** makes the strongest first impression and the weakest 30-second scan. The desktop metaphor forces a visitor to learn an interface before they can read a résumé, and glass + blur eats the mobile performance budget that protects the LCP. It survives here only as an optional dock specimen, not as the page.

**Plotter alone** is the most distinctive and the most distracting. Generative art competes with project evidence for attention, and the two-tone accent breaks the one-accent rule.

**Enhancement-first wins because the content and interactions are already there; only the surface needs hierarchy:**
- Every cyber effect is removed **at the component where it competes with content**, not globally. The next component still looks like the old site until it is deliberately migrated.
- Every interaction stays: typing, flip, drag, tabs, marquee, lightbox, modal focus trap, music, theme toggle.
- The only new visual asset is a typeface and a token set. No dock is required; no widget is invented; no copy is added.

## What composes the enhancement layer

| Layer | From | Concrete form in the existing site |
|---|---|---|
| **Content** | A | Additive `--mg-*` tokens: cream `#FAF7F1` / warm charcoal `#12100D`, ink `#171310` / `#F4EFE7`, Instrument Serif display, existing Space Grotesk body, existing JetBrains Mono metadata. Applied per component, not as a global swap. |
| **Proof** | A | Existing stat counters and project/experience evidence get serif numerals and mono labels. **No new metric row** — that would be new content. |
| **Navigation** | B | Existing top nav pill flattens: 1px rule, accent underline for active, no ripples/pulse. Optional dock is deferred and shown only in the sample sheet. `Ctrl/Cmd+K` palette gets the Spotlight treatment. |
| **Project surfaces** | B | The existing 3D carousel stays. Its faces become paper case-study cards: 1px line, small radius, no glow, no spinning rings, mono chips, serif title. Flip and drag are untouched. |
| **Widgets** | B | Only what already exists: the live clock/date in the hero card, the "online" signal, the music visualizer. No new fetch, no fake GitHub sparkline. |
| **Signature** | C | The existing typewriter name, now in serif with one accent word. Hairline section rules and mono eyebrows. No ink-wipe, no pointer trace in v1. |
| **Dark mode** | A+B | Authored twice by hand: warm near-black `#12100D`, surfaces `#1B1815`, accent lifted to `#F07A55`. Existing `.light` override block stays until each consumer is migrated; no big-bang inversion. |

### Explicitly rejected

- WebGL hero / always-on canvas (budget).
- Draggable windows, boot sequence, taskbar, desktop icons (metaphor tax, mobile hostility).
- Cursor trail on the full page (novelty, accessibility noise) — not in v1.
- Second accent, gradients-as-decoration, glow shadows, and Orbitron in display roles (the import is audited last, not removed first).
- Fake widgets with hardcoded numbers presented as live (dishonest signal).

---

## Risks of each direction, and how the hybrid answers them

| Risk | Where it bites | Mitigation in this enhancement |
|---|---|---|
| Editorial reads as "designer, not engineer" | A | The existing proof stays in place: stat counters, project tags, experience outcomes, certificate wall. Mono metadata and a documentary project modal re-frame it; no metric row is invented. |
| Flattening removes hierarchy instead of adding it | A/B | One accent per viewport, a 1px rule system, and three surface steps replace glow. Check every screen at arm's length: if two elements compete, remove one border before adding a color. |
| Glass/blur tanks mobile perf | B | Every touched surface becomes solid; no new backdrop-filter is introduced. The canvas stops animating on small/low-memory devices. |
| Serif font costs LCP or causes layout shift | A | One 400 weight, `display=swap`, Georgia fallback, and `size-adjust` if needed. Measure the hero LCP before and after; revert to Georgia if it regresses. |
| The site looks half-migrated during rollout | all | Components are migrated whole, one commit each, and the old global tokens stay in place. Do not ship Wave 1 with a partially converted section header and an untouched card in the same viewport without checking it. |
| Two-accent drift | C | Accent = vermilion only. Emerald/amber are allowed **only** as 6px status dots, never as fills or text. |
| Custom effects inflate JS | all | There are no new effects and no new dependency. The pass removes state, timers, and infinite animations. Budget is negative, not +15 KB. |
| Light mode regressions from the `.light !important` layer | all | Do not delete the override block. New `--mg-*` surfaces are authored twice and tested in both themes; remove an override only after its last consumer is migrated. |
| Dark mode becomes a filter | all | Tokens are authored twice by hand; dark is tested first-class, not derived by inversion. |

## Kill criteria (when to fall back)

- If a touched component loses its active/hover affordance after the glow is removed → restore a 2px accent rule or a surface step before restoring the glow.
- If hero or project-card LCP regresses past 2.2s after the serif swap or the card restyle → drop Instrument Serif to Georgia and re-measure before reverting the restyle.
- If the `.light` theme shows contrast failures on `--mg-ink-2` labels → darken ink-2 before touching the accent.
- If two of three external reviewers describe the result as "unfinished" rather than "calmer" → add spacing and hierarchy (one rule, one accent, one larger serif line) before adding any effect back.

## Build order — three waves (not a rebuild)

The full breakdown, with file-level before/after, is in [`05-enhancement-map.md`](./05-enhancement-map.md).

1. **Wave 1 — quick wins:** additive tokens + type utilities; section-header pattern; navbar flatten; footer; command palette; canvas palette and perf guard.
2. **Wave 2 — signature:** hero de-cyber; project card faces; tech-stack HUD; experience dashboard; achievements cards.
3. **Wave 3 — polish:** About terminal; Journey timeline; Connect form and socials; project modal; motion and contrast audit; dead-code removal; dark/light parity.

Each row is its own reversible commit. Do not start with a global token replacement, and do not delete the `.light !important` layer until its last consumer is migrated.

## Open decisions for the user

1. **Accent temperature** — print vermilion `#B24328` (warm, editorial) vs a cooler ink-blue `#2A46D8`. Vermilion is approved and active; cobalt is documented only as a five-token alternative in `03-tokens.md`.
2. **Dock presence** — deferred. The sample sheet shows it to price the option; it is not part of the three waves.
3. **Pointer trace** — not in v1. The existing typewriter is the signature moment.
4. **Serif display** — Instrument Serif (high contrast, elegant) vs Fraunces (softer, more expressive). Instrument recommended for longevity; Georgia is the zero-request fallback.
5. **Widgets** — none new. Reuse the existing clock/date and online state; no GitHub fetch, no "currently building" tile.

# Theme Lab — 03 Design Tokens & Component Rules

**Theme:** Monograph OS
**Accent choice:** print vermilion (`#B24328` light / `#F07A55` dark). Cobalt is a one-line swap if preferred later (see §9).
**Rule:** every value below is authored for both themes. Dark is not derived by inverting light.

---

## 1. Color roles

### Light (default)

| Token | Hex | Role | Contrast note |
|---|---|---|---|
| `--canvas` | `#FAF7F1` | Page ground, warm paper | — |
| `--surface` | `#FFFFFF` | Cards, dock, modals | — |
| `--surface-2` | `#FDFBF7` | Inset panels, code blocks | — |
| `--ink` | `#171310` | Headings, body | 17.3:1 on canvas |
| `--ink-2` | `#6A6157` | Secondary text, deks | 5.7:1 on canvas |
| `--ink-3` | `#8A8073` | Tertiary/meta only (≥ 16px or non-essential) | 3.6:1 — **never body** |
| `--line` | `#E3DCD0` | Hairlines, decorative borders | decorative only |
| `--line-strong` | `#7A7062` | Input borders, control outlines | 4.5:1 on canvas |
| `--accent` | `#B24328` | Links, active state, numerals, one CTA | 5.3:1 on canvas |
| `--accent-hover` | `#9A3720` | Hover/press of accent | 6.7:1 |
| `--accent-tint` | `#F3E2DA` | Selected rows, chips, hover fill | ink on tint ≈ 14:1 |
| `--accent-ink` | `#FFFFFF` | Text on accent | 5.6:1 on accent |
| `--focus` | `#B24328` | Focus ring on canvas/surface | — |
| `--focus-on-accent` | `#171310` | Focus ring on accent surfaces | — |
| `--success` | `#1E6B45` | Availability dot, form success | ~6.0:1 |
| `--warning` | `#8A5A00` | Form warning | ~5.5:1 |
| `--danger` | `#A32218` | Form errors | 7.0:1 |

### Dark

| Token | Hex | Role | Contrast note |
|---|---|---|---|
| `--canvas` | `#12100D` | Page ground, warm near-black | — |
| `--surface` | `#1B1815` | Cards, dock, modals | — |
| `--surface-2` | `#221E1A` | Inset panels, raised rows | — |
| `--ink` | `#F4EFE7` | Headings, body | 16.6:1 on canvas |
| `--ink-2` | `#A79C8D` | Secondary text | 7.1:1 on canvas |
| `--ink-3` | `#7D7366` | Tertiary/meta only | 4.1:1 |
| `--line` | `#302B25` | Hairlines | decorative only |
| `--line-strong` | `#7A6F60` | Input borders, control outlines | 4.1:1 on canvas |
| `--accent` | `#F07A55` | Links, active state, numerals | 7.0:1 on canvas |
| `--accent-hover` | `#F58F6E` | Hover/press | 8.2:1 |
| `--accent-tint` | `#3A211A` | Selected rows, chips | ink on tint ≈ 12:1 |
| `--accent-ink` | `#1A0F0A` | Text on accent | 6.8:1 |
| `--focus` | `#F07A55` | Focus ring | — |
| `--focus-on-accent` | `#1A0F0A` | Focus ring on accent | — |
| `--success` | `#6EE7A8` | Status dot only | — |
| `--warning` | `#F5B96B` | Status only | — |
| `--danger` | `#FF8A7A` | Form errors | 8.3:1 |

**Discipline:** accent is one hue. Green/amber/red exist **only** for status and form semantics, never as decoration. No gradients except the hero portrait scrim (ink → transparent), which must be flat-safe.

### Ready-to-paste token block

```css
:root {
  color-scheme: light;
  --canvas: #faf7f1;  --surface: #ffffff; --surface-2: #fdfbf7;
  --ink: #171310;     --ink-2: #6a6157;   --ink-3: #8a8073;
  --line: #e3dcd0;    --line-strong: #7a7062;
  --accent: #b24328;  --accent-hover: #9a3720;
  --accent-tint: #f3e2da; --accent-ink: #ffffff;
  --focus: #b24328;   --focus-on-accent: #171310;
  --success: #1e6b45; --warning: #8a5a00; --danger: #a32218;

  --shadow-1: 0 1px 2px rgb(23 19 16 / .05);
  --shadow-2: 0 8px 24px -12px rgb(23 19 16 / .18);
  --shadow-3: 0 24px 64px -32px rgb(23 19 16 / .28);
  --shadow-dock: 0 16px 40px -20px rgb(23 19 16 / .28);
}

[data-theme="dark"] {
  color-scheme: dark;
  --canvas: #12100d;  --surface: #1b1815; --surface-2: #221e1a;
  --ink: #f4efe7;     --ink-2: #a79c8d;   --ink-3: #7d7366;
  --line: #302b25;    --line-strong: #7a6f60;
  --accent: #f07a55;  --accent-hover: #f58f6e;
  --accent-tint: #3a211a; --accent-ink: #1a0f0a;
  --focus: #f07a55;   --focus-on-accent: #1a0f0a;
  --success: #6ee7a8; --warning: #f5b96b; --danger: #ff8a7a;

  --shadow-1: 0 1px 0 rgb(0 0 0 / .40);
  --shadow-2: 0 12px 32px -20px rgb(0 0 0 / .80);
  --shadow-3: 0 32px 80px -40px rgb(0 0 0 / .90);
  --shadow-dock: 0 24px 56px -28px rgb(0 0 0 / .90);
}
```

---

## 2. Typography

### Families (3 total, 1 new licensing decision)

```css
--font-display: "Instrument Serif", Georgia, "Times New Roman", serif;
--font-sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
```

| Family | Weights loaded | Use | Notes |
|---|---|---|---|
| Instrument Serif | 400 + 400 italic | H1, H2, pull quotes, big numerals | OFL; only regular — never synthesize bold. Hierarchy via size/color, emphasis via italic |
| Inter | 400, 500, 600 | Body, UI, buttons, labels | OFL; `font-feature-settings: "cv11", "ss01"` optional |
| JetBrains Mono | 400, 500 | Eyebrows, dates, chips, metrics, palette rows | Already in project; `"tnum"` for figures |

**Loading:** self-host woff2 in the build thread, subset to `latin`, `font-display: swap`, preload only Inter 400 + Instrument Serif 400. No Orbitron anywhere.

### Scale (fluid, 1.25 ratio at small, ~1.33 at display)

| Token | Size | Line-height | Tracking | Use |
|---|---|---|---|---|
| `--text-xs` | 12px | 1.5 | +0.14em (mono caps) | Eyebrows, labels |
| `--text-sm` | 14px | 1.55 | 0 | Captions, chips, meta |
| `--text-base` | 17px | 1.65 | -0.005em | Body |
| `--text-lg` | 20px | 1.55 | -0.01em | Lede, card body |
| `--text-xl` | clamp(22px, 1.2rem + .4vw, 26px) | 1.35 | -0.015em | Card titles |
| `--text-2xl` | clamp(28px, 1.5rem + 1vw, 36px) | 1.2 | -0.02em | Sub-sections |
| `--text-3xl` | clamp(36px, 2rem + 2vw, 48px) | 1.12 | -0.02em | Section titles (sans contexts) |
| `--text-display-2` | clamp(40px, 2rem + 3.6vw, 68px) | 1.02 | -0.02em | Section titles (serif) |
| `--text-display-1` | clamp(56px, 2.4rem + 7.6vw, 132px) | 0.92 | -0.025em | Hero name |

```css
--text-xs: .75rem;      --text-sm: .875rem;
--text-base: 1.0625rem; --text-lg: 1.25rem;
--text-xl: clamp(1.375rem, 1.2rem + .4vw, 1.625rem);
--text-2xl: clamp(1.75rem, 1.5rem + 1vw, 2.25rem);
--text-3xl: clamp(2.25rem, 2rem + 2vw, 3rem);
--text-display-2: clamp(2.5rem, 2rem + 3.6vw, 4.25rem);
--text-display-1: clamp(3.5rem, 2.4rem + 7.6vw, 8.25rem);
```

**Rules**
- Hero H1 is serif 400, two lines max, italic allowed on one word for emphasis (no gradient text).
- Body max width **68ch**; deks **56ch**; never justify.
- Section titles: serif, 2 lines max, `text-wrap: balance`.
- Mono labels are uppercase, 12px, `+0.14em`; never used for paragraphs.
- Tabular numerals on every metric (`font-variant-numeric: tabular-nums`).

---

## 3. Space, grid, radii, borders

### Spacing (8px rhythm, 4px half-step)

```css
--space-1: 4px;  --space-2: 8px;   --space-3: 12px; --space-4: 16px;
--space-5: 24px; --space-6: 32px;  --space-7: 40px; --space-8: 48px;
--space-9: 64px; --space-10: 80px; --space-11: 96px; --space-12: 128px; --space-13: 160px;
```

- Section padding block: `clamp(64px, 9vw, 160px)`.
- Container: `max-width: 1240px`, inline padding `clamp(20px, 5vw, 48px)`.
- Grid: 12 columns, gap `clamp(16px, 2vw, 32px)`.
- Editorial splits: hero 7/5, case study 7/5, timeline 8/4.

### Breakpoints

| Name | Min width | Layout |
|---|---|---|
| `sm` | 640 | 2-col proof, 1-col cards |
| `md` | 768 | dock enabled, 7/5 hero |
| `lg` | 1024 | 4-col proof, full timeline |
| `xl` | 1280 | max container, margin numerals |

### Radii

```css
--radius-xs: 3px;  --radius-sm: 6px;  --radius-md: 10px;
--radius-lg: 14px; --radius-xl: 20px; --radius-pill: 999px;
```

Cards/windows `lg`; inputs/buttons `sm`; dock `pill`; tags `pill`; media inside cards `0` (clipped by parent).

### Borders & elevation

- Hairline: `1px solid var(--line)`.
- Control: `1px solid var(--line-strong)`.
- Elevation light: shadows above; dark: `--shadow-*` + visible line, never blur-glow.
- Max one shadow per element. No colored shadows.

---

## 4. Motion

```css
--dur-1: 120ms;  /* color, opacity, icon swaps */
--dur-2: 200ms;  /* hover lift, underline, dock tooltip */
--dur-3: 320ms;  /* reveals, dock transition, modal enter */
--dur-4: 560ms;  /* section entrance, once */
--ease-out: cubic-bezier(.22, 1, .36, 1);
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--stagger: 40ms;
```

**Rules**
- Animate `transform` and `opacity` only. No animated `height`, `top`, `filter`, or `box-shadow` beyond simple color transitions.
- Reveals: 12px rise + fade, once, max 6 items staggered. No per-letter animation except the hero wipe.
- Hover lift: `translateY(-2px)` cards, `-1px` buttons. Never scale text.
- Dock spring: Framer `{ stiffness: 320, damping: 30 }`, transform only.
- Under `prefers-reduced-motion: reduce`: `--dur-*: 0.01ms`, no transforms, no wipe, no marquee, intro skipped, counters show final value instantly.
- No auto-playing carousels. No looping decorative animation in the viewport.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
}
```

---

## 5. Z-index, icons, focus

```css
--z-base: 0; --z-sticky: 10; --z-dock: 40;
--z-overlay: 60; --z-palette: 70; --z-toast: 80;
```

- Icon sizes: 16 (inline), 20 (buttons), 24 (dock). Stroke 1.5, currentColor, `lucide-react` stays.
- Touch target minimum **44×44px**, including icon-only buttons.
- Focus: `:focus-visible` only, `outline: 2px solid var(--focus); outline-offset: 2px; border-radius: inherit`. On accent surfaces use `--focus-on-accent`. Never `outline: none` without a replacement. Skip-link first in DOM, visibly shown on focus.

---

## 6. Component rules

### 6.1 Top bar & dock

**Top bar (mobile + top of page)**
- Height 64px desktop / 56px mobile; sticky; `background: color-mix(in srgb, var(--canvas) 88%, transparent)` + `backdrop-filter: blur(10px)`; 1px bottom line. Solid fallback via `@supports not`.
- Brand: mono 600, 15px, letter-spacing `.02em`, e.g. `DP.` — accent period only.
- Nav: 14px Inter 500, gap 28px; active = ink + 2px accent underline offset 6px; inactive = ink-2.
- Actions: ⌘K hint (mono 11, bordered pill), theme toggle 40px, Résumé button (primary, 40px).
- Mobile: brand + theme toggle + menu button; drawer is a Radix sheet, full-height, 44px rows, focus trap, accent active bar.

**Dock (≥ 768px only, after 120px scroll)**
- Bottom center, 16px from bottom; height 56px; padding 6px; radius pill; surface 82% + blur 14px (desktop only); 1px line; `--shadow-dock`.
- 5 destinations max + divider + theme toggle. Items 44×44, icon 20, label tooltip above (mono 11, surface, line) on hover/focus.
- Active: `--accent-tint` fill, accent icon, 3px dot below. Inactive: ink-2.
- Hides on scroll-down past 200px, returns on scroll-up; transitions 320ms; no hide while focus is inside. `aria-current="page"`.
- Dock duplicates, never replaces, the top nav. Same links/order. No draggable windows.

### 6.2 Hero

- Grid 7/5 desktop; stacked mobile (copy → portrait → widgets).
- Eyebrow: mono 12, ink-2, with 6px accent square/dot; e.g. `FULL-STACK · AI/ML · CLOUD — KOLKATA, IN`.
- H1: `--text-display-1`, serif, ink, max 2 lines. Static text is the real DOM; accent wipe layer is `aria-hidden` and clipped to pointer (fine pointer + motion allowed only).
- Lede: 20px, ink-2, max 52ch, 2–3 lines.
- CTAs: one primary (accent), one ghost/secondary. Height 48px desktop / 44px mobile. Resume + Work are the only two.
- Meta row: 3 items max, mono 11 labels above 14px values, separated by hairlines; includes availability dot (success), local time, focus.
- Portrait: window frame `radius-lg`, 4:5 media, `loading="lazy"` (it is below the H1, not LCP), 1px line, caption bar mono 11. No tilt, no glint, no parallax.
- Widgets: at most 2, stacked to the right or below portrait; 1px line, surface, mono header, static fallback if fetch fails. Failure text: "activity unavailable".
- Hero must remain fully legible with all decorative layers removed.

### 6.3 Section header

- Eyebrow: `01 — SELECTED WORK`, mono 12, accent index + ink-2 rest, tracking `.14em`.
- Title: serif `--text-display-2`, ink, max 2 lines, `text-wrap: balance`; optional italic emphasis on one word.
- Dek: 17–20px, ink-2, max 56ch, aligned to the title's baseline block.
- Layout: title left, dek right on a 7/5 split (desktop); stacked mobile with 16px gap.
- Rule: full-width 1px line, 24px below the header block; optional oversized mono section numeral (`01`) in the right margin at xl only, ink-3, 12px.
- Spacing: 40px eyebrow→title, 20px title→dek, 32px→rule, 64px→content.

### 6.4 Cards (project / window surfaces)

- Surface `--surface`, 1px `--line`, radius `lg`, `--shadow-1`, `overflow: clip`.
- Window bar: 40px, mono 12, index left, stack center/right, status right; bottom 1px line; background `--surface-2`.
- Media: fixed 16:10, `aspect-ratio`, `object-fit: cover`, lazy + `decoding="async"`, skeleton = `--surface-2` at same ratio. No CLS.
- Body: padding 24/32; title serif 26–30px; summary 16px ink-2 max 60ch; metrics row 3 items max separated by hairlines (mono values, ink-2 labels).
- Tags: mono 11, pill, 1px line, ink-2; max 5 visible + `+2`.
- Hover (fine pointer): `translateY(-2px)`, border `--line-strong`, `--shadow-2`, 200ms; arrow shifts 2px. No image zoom, no tilt.
- Focus: whole-card link overlay gets a 2px accent ring inset 2px; only one interactive layer (no nested links). Secondary links use a footer row outside the overlay.
- Mobile: CTA always visible ("Read case study →"); no hover dependency.

### 6.5 Buttons

| Variant | Ground | Text | Border | Use |
|---|---|---|---|---|
| Primary | `--accent` | `--accent-ink` | none | One per view, Résumé/Contact |
| Secondary | `--surface` | `--ink` | 1px `--line-strong` | Alternate action |
| Ghost | transparent | `--ink` | none; underline on hover | Inline/tertiary |
| Danger | `--danger` | white/ink-appropriate | none | Destructive only |

- Height 44px (sm 36, lg 48); padding 0 20px; radius `sm`; Inter 500 14px; gap 8px to icon.
- Hover: primary `--accent-hover`; secondary border ink; 200ms. Press: `translateY(1px)`. Disabled: opacity .45, no shadow, `cursor: not-allowed`.
- No glow, no gradient, no uppercase button labels.

### 6.6 Forms (contact)

- Label above field, 14px 500, ink; optional hint 13px ink-2; required marked in text, not color alone.
- Input/textarea: 48px min (textarea 160px), surface, 1px `--line-strong`, radius `sm`, padding 12px 14px, 16px text (prevents iOS zoom).
- Focus: border `--accent` + 2px accent ring at 2px offset; do not remove native caret.
- Error: 1px `--danger` border + 13px message with icon, `aria-describedby`, `aria-invalid="true"`; never color-only.
- Submit: primary, full-width on mobile, loading state with spinner + "Sending…", success toast (Radix/sonner) with `role="status"`, no confetti.
- Keep EmailJS flow and honeypot; no placeholder-only labels.

### 6.7 Modal (project detail) & command palette

**Modal**
- Overlay: `rgb(23 19 16 / .32)` light, `rgb(0 0 0 / .64)` dark; optional 8px blur on desktop only.
- Panel: `--surface`, 1px line, radius `xl`, `--shadow-3`, max-width 880px, max-height 85dvh, internal scroll, `padding-bottom: env(safe-area-inset-bottom)`.
- Enter 200ms fade + 8px rise; exit 120ms. Radix handles focus trap, Esc, restore focus, scroll lock with scrollbar compensation, `aria-modal`.
- Close: 44px, top-right, icon-only with `aria-label="Close"`; secondary close at the end of long content.
- Mobile: full-height sheet, radius top only, drag handle optional.
- Content: mono meta row, serif title, metric strip, 16:10 cover, sections with 64ch max, no autoplay video.

**Command palette**
- 640px, top 18vh, radius `lg`, line, `--shadow-3`; backdrop as modal.
- Search row 52px, 16px, no border on input; rows 44px, mono shortcut right, icon left.
- Selected row: `--accent-tint` + 2px accent left bar + ink; hover same but no bar.
- Groups: Navigate · Projects · Links. Empty state: "No matches — try 'projects'".
- Footer: mono 11 key hints (`↑↓ navigate · ↵ open · esc close`); mobile shows "Tap to open".
- `⌘K` / `Ctrl+K`, `/` optional; never steals focus on load.

### 6.8 Badges, chips, links, lists

- Chips: pill, 1px line, 11px mono, 4px 10px, ink-2; active chip accent-tint + accent text.
- Inline links: accent, underline 1px at 3px offset; hover thicken to 2px (no color change alone). Visited same as unvisited.
- Lists: 1px separators, 16px vertical padding, no bullets when items have leading mono index.

---

## 7. Accessibility checklist (build gate)

- [ ] Every text/background pair in §1 re-verified with a contrast tool (not eyeballed).
- [ ] Focus ring visible on all interactive elements in both themes, including inside modals and the dock.
- [ ] Keyboard path: skip link → nav → hero CTAs → sections → palette (`⌘K`) → modal trap/restore.
- [ ] `aria-current` on active nav/dock; dock labels announced.
- [ ] Icons that carry meaning have text or `aria-label`; decorative SVGs `aria-hidden`.
- [ ] No hover-only content: project CTAs, dock labels, tooltips all reachable by focus/tap.
- [ ] Reduced motion removes wipe, reveals, marquee, smooth scroll, dock spring.
- [ ] Touch targets ≥ 44px; body text ≥ 16px on mobile.
- [ ] Zoom to 200% and 320px width: no horizontal scroll, no clipped text.
- [ ] `prefers-contrast: more` → borders to ink-2, no shadow reliance.

## 8. Tailwind / shadcn bridge

The repo currently stores colors as HSL channels for `hsl(var(--x))`. Two clean options:

1. **Recommended:** map semantic Tailwind colors directly to CSS vars:
   ```ts
   colors: {
     canvas: "var(--canvas)",
     surface: "var(--surface)",
     ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)", 3: "var(--ink-3)" },
     line: { DEFAULT: "var(--line)", strong: "var(--line-strong)" },
     accent: { DEFAULT: "var(--accent)", hover: "var(--accent-hover)", tint: "var(--accent-tint)", ink: "var(--accent-ink)" },
   }
   ```
   Opacity modifiers then use `color-mix()` or a `/`-free utility.
2. Keep hsl channels only if the existing shadcn components depend on them; convert the hex tokens once, commit the channels, and delete the `.light *` override layer entirely.

**Remove:** the current `!important` light-mode override block, Orbitron, `neon-*` tokens, glow keyframes, and the `bg-primary/5` solidification hacks. Dark becomes `:root` default or `.dark`, light becomes the override — whichever the theme provider already writes; tokens must be symmetric either way.

## 9. Swap: cobalt accent (if chosen later)

Only these change:
`--accent: #2A46D8` / dark `#8FA2FF`; `--accent-hover: #1F37B8` / `#A6B6FF`; `--accent-tint: #E3E8FF` / `#1E2A55`; `--accent-ink: #FFFFFF` / `#0B0F1A`; `--focus` follows accent. Everything else is untouched — that is the test that the token system is real.

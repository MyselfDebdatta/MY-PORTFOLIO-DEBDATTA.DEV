# Enhancement Map — Monograph OS, applied in place

> **Enhancement-first.** This document does not propose a new portfolio. It proposes a set of small, reversible edits to the portfolio that already exists, expressed in the Monograph OS visual language: warm paper/charcoal, cream ink, one vermilion accent, a serif display voice, mono metadata, and hairline rules instead of glow.
>
> Every row below maps to a real class name or element that is in the current source. Nothing here requires a new page, a new section, new copy, or a new dependency.

| | |
|---|---|
| **Status** | Design-only. No application files were changed. |
| **Scope** | `design/theme-lab/` only. `src/`, `index.html`, `package.json`, `vite.config.ts`, `tailwind.config.ts`, and assets are untouched. |
| **Content** | No copy is added, removed, or reordered. `Content-touch = No` for every component. |
| **Behaviour** | Routing, section order, forms, modals, music, theme toggle, i18n, reduced-motion, and perf guards stay. |
| **Companion** | [`mockup.html`](./mockup.html) is now a **component sample sheet** (navbar, project card, dock, section header), not a page. See §8. |

---

## 1. What "enhancement" means here

The current site is already a complete cyber-neon system: Orbitron display type, teal/purple/pink glow, conic gradient frames, tilt, scanlines, glass panels, rainbow status pills. The problem is not that it lacks a theme. The problem is that the effects are applied at full volume everywhere, so nothing has hierarchy.

The Monograph OS pass is therefore **subtractive first, additive second**:

1. **Remove a decoration** (glow, conic ring, gradient text, corner brackets, scanline) at the component where it competes with content.
2. **Replace it with a structural device** (a hairline rule, a mono label, a serif line, a flat surface).
3. **Keep the interaction** (typing, flip, tabs, marquee, modal focus trap) exactly as it is.

This is why the map is organised by component rather than by token: a global token swap would flip the whole site at once, break the existing `.light` override layer, and violate the "surgical" brief. Instead we add a small `--mg-*` token set and apply it only where a component is being touched.

---

## 2. Foundation: additive tokens only

Add these beside the existing tokens in [`src/index.css`](../../src/index.css). Do **not** replace `--primary`, `--accent`, `--neon-*`, or the `.light` `!important` block in the first pass — untouched components still depend on them.

```css
@layer base {
  :root {
    /* dark is the default theme in the current file */
    --mg-paper: 36 16% 6%;          /* #12100D */
    --mg-surface: 30 13% 9%;        /* #1B1815 */
    --mg-surface-2: 30 13% 12%;
    --mg-ink: 37 37% 93%;           /* #F4EFE7 */
    --mg-ink-2: 35 13% 60%;         /* #A79C8D */
    --mg-ink-3: 33 8% 42%;
    --mg-rule: 33 13% 17%;          /* #302B25 */
    --mg-rule-strong: 33 12% 42%;
    --mg-accent: 14 84% 64%;        /* #F07A55 */
    --mg-accent-tint: 13 38% 16%;   /* #3A211A */
    --mg-accent-ink: 26 18% 8%;     /* text on accent in dark */

    --mg-display: 'Instrument Serif', Georgia, 'Times New Roman', serif;
    --mg-focus-width: 2px;
  }

  .light {
    --mg-paper: 40 47% 96%;         /* #FAF7F1 */
    --mg-surface: 0 0% 100%;
    --mg-surface-2: 40 47% 98%;
    --mg-ink: 26 18% 8%;            /* #171310 */
    --mg-ink-2: 32 10% 38%;         /* #6A6157 */
    --mg-ink-3: 33 7% 58%;
    --mg-rule: 38 25% 85%;          /* #E3DCD0 */
    --mg-rule-strong: 33 12% 48%;
    --mg-accent: 12 63% 43%;        /* #B24328 */
    --mg-accent-tint: 19 51% 90%;   /* #F3E2DA */
    --mg-accent-ink: 0 0% 100%;
  }
}
```

**Why these values:** the accent pairs were contrast-checked in `03-tokens.md` — ink/canvas **17.27** light and **16.59** dark, ink-2/canvas **5.68** / **7.04**, accent/canvas **5.27** / **6.89**. Vermilion is the only accent; do not introduce a second hue to compensate.

**Font loading:** append `Instrument+Serif:ital@0;1` to the existing Google Fonts `@import`. One family, one weight (400), `display=swap`, Georgia fallback. If the owner wants zero font-request growth, skip the import and use Georgia; the layout is authored to survive either.

**Type utility (add once, use per component):**

```css
@layer components {
  .mg-display {
    font-family: var(--mg-display);
    font-weight: 400;
    letter-spacing: -0.015em;
    line-height: 1.02;
  }
  .mg-label {
    font-family: var(--font-mono);
    font-size: 0.6875rem;              /* 11px */
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: hsl(var(--mg-ink-2));
  }
  .mg-rule { border-color: hsl(var(--mg-rule)); }
}
```

**Orbitron:** keep the `--font-display` declaration for now. Per-component work moves headings to `.mg-display`; after the last in-scope component is migrated (Wave 3), audit whether Orbitron still has usage before removing the import. Do not delete it in Wave 1.

**Focus ring (per component):**

```css
a:focus-visible, button:focus-visible, input:focus-visible,
textarea:focus-visible, [role='button']:focus-visible {
  outline: var(--mg-focus-width) solid hsl(var(--mg-accent));
  outline-offset: 2px;
}
```

---

## 3. Summary matrix

Legend — **Effort:** S ≤ 1 h, M = half day, L = full day or more. **Impact:** H = changes first impression, M = changes texture, L = barely visible. **Risk:** likelihood of visual/behavioural regression. **Content:** always **No**.

| # | Component | Primary enhancement | Category | Effort | Impact | Risk | Content |
|---|---|---|---|---|---|---|---|
| 1 | Navbar | Flatten the pill bar; active item becomes an accent rule, not a glowing pill; delete ripples/pulse | color · motion | M | H | L | No |
| 2 | HeroSection | Serif headline with one accent word; one primary CTA; collapse 5 status pills to one mono line; de-cyber the profile card | type · layout · motion | L | H | M | No |
| 3 | AboutSection | Editorial header; paper terminal; serif stats; mono prompt accent only | type · surface | M | M | L | No |
| 4 | JourneySection | Left-aligned header; chips without glow; hairline spine; serif school names | type · color · motion | M | M | L | No |
| 5 | TechStackSection | HUD panel becomes a ruled readout; remove per-tech rainbow title and glow bars; static meter | color · motion | M | H | M | No |
| 6 | ExperienceSection | Command-center palette reduced to ink + accent; static timeline line; serif titles; calmer transitions | color · type · motion | L | H | M | No |
| 7 | ProjectsSection | Keep the 3D carousel; restyle both faces as paper case-study cards; delete glow and quantum rings | surface · type · decoration | L | H | M | No |
| 8 | ProjectDetailModal | Flat sheet, ruled key details, mono section labels; no blur/glow | surface · type | M | M | L | No |
| 9 | AchievementsWall | Paper certificate cards; flat placeholders; remove brackets/sparkles; slower, calmer hover | decoration · motion | M | M | L | No |
| 10 | ConnectSection | Ruled form and info panel; square-ish inputs; social rows instead of colored tiles; accent tint replaces gradient | surface · color | M | M | M | No |
| 11 | Footer | Serif flat watermark; mono colophon; accent used once | type · color | S | M | L | No |
| 12 | CommandPalette | Paper Spotlight sheet; mono group labels; accent selection bar; no blur | surface · type | S | M | L | No |
| 13 | CanvasBackground | Warm the palette, cut glow/particle load, skip motion on small devices | color · perf | S | H | M | No |

---

## 4. Component-by-component detail

Each block follows the same shape: **real anchors → before → after → keep**. Class names are copied from the current files so the later implementation thread can search for them directly.

### 4.1 Navbar — `src/components/Navbar.tsx` · M · H · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Shell | `motion.nav` + `scrolled ? 'glass-panel !rounded-none border-b border-border/50'` | Keep the fixed shell and the scroll trigger. Replace `glass-panel` with `bg-[hsl(var(--mg-paper))/0.94] border-b border-[hsl(var(--mg-rule))] backdrop-blur-md`; drop the glass shadow. |
| Wordmark | `font-display ... font-bold neon-text tracking-wider` | Remove `neon-text`. Use `font-heading font-medium tracking-[0.18em] text-foreground`; keep the exact `<debdatta.dev/>` string. No new logo mark. |
| Pill bar | `rounded-full border border-border/60 bg-background/50 backdrop-blur-md` + inline `boxShadow: 0 0 24px ...` | Keep the pill silhouette (it is already the nav's identity). Remove the inline glow, use `border-[hsl(var(--mg-rule))] bg-[hsl(var(--mg-surface))/0.92]`, and a single `shadow-[0_1px_0_hsl(var(--mg-rule))]` at most. |
| Hover | `bg-primary/10` halo per item | Keep the hover state but make it `bg-[hsl(var(--mg-ink))/0.04]`, no scale, no glow. |
| Active | `layoutId="nav-active-pill"` gradient `primary → neon-purple` + `boxShadow` glow; separate `nav-active-dot` with glow | Delete the gradient fill and the pulsing `boxShadow` loop. Keep one shared `layoutId` element as a **2px accent rule** pinned to the bottom of the item (`absolute left-3 right-3 -bottom-[6px] h-[2px] bg-[hsl(var(--mg-accent))]`). Active label: `text-foreground`, icon accent. |
| Click ripples | `Ripple` state, `bg-primary/40`, 6× scale animation in `onClick` | Remove the ripple state, the `onClick` timer, and the render block. Navigation is not a toy. This also removes a `setTimeout` per click. |
| Right cluster | Three separate `rounded-full ... bg-background/40` icon buttons; primary-colored icons | Unify into one `h-9 rounded-lg border border-[hsl(var(--mg-rule))]` group with `divide-x`. Icons default `text-[hsl(var(--mg-ink-2))]`; hover `text-foreground bg-[hsl(var(--mg-surface-2))]`. Theme/music stay exactly where they are. |
| Music visualizer | (bars near the music control) primary-colored | Recolor to `hsl(var(--mg-ink-3))`; no glow. |
| Mobile menu | `md:hidden glass-panel` sheet, uppercase links | Paper sheet with `border-t` and 1px separators between links. Keep labels, order, and icons. Remove the `glass-panel` class. |
| Mobile FABs | `w-12 h-12 rounded-full glass-panel shadow-lg border border-primary/20 ... backdrop-blur-md` | Solid `bg-[hsl(var(--mg-surface))] border border-[hsl(var(--mg-rule))]`, no shadow, no blur, icon ink. Keep the same two buttons and positions. |
| A11y | Links have no `aria-current` | Add `aria-current={isActive ? 'page' : undefined}` while touching the active branch. Attribute only — not content. |

**Keep:** all links, order, `layoutId` motion, scroll-spy, music control, intro replay, theme toggle, `Ctrl/Cmd+K` opener, 44px mobile targets.

---

### 4.2 HeroSection — `src/components/HeroSection.tsx` · L · H · M

| Area | Current anchor | Enhancement |
|---|---|---|
| Eyebrow | `neon-button !px-6 !py-2 text-sm` with `animate-pulse-glow` dot | Replace the button-shaped badge with a plain mono line: `mg-label` + an 8px accent square. No border, no fill. Same `hero.welcome` string. |
| H1 | `text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight` | Keep sizes. Swap `font-display font-bold` → `mg-display`, `leading-[0.95]`. This is the single largest perceived change on the page. |
| Name | `animated-gradient-text` on `{typed}` | Replace with `text-[hsl(var(--mg-accent))]`. Typing, cursor, and `aria-label` stay. The gradient is what makes the hero read "template cyber". |
| Cursor | `w-[3px] ... bg-primary animate-pulse-glow` + `boxShadow` | `bg-[hsl(var(--mg-accent))]`, blink via `opacity` keyframes only, no glow. |
| Role line | `font-mono text-base md:text-lg text-primary` + glow cursor | Keep mono. Make the role `text-[hsl(var(--mg-ink-2))]`; accent only the leading `>`. |
| CTAs | Three equal `neon-button` links: Résumé, LinkedIn, GitHub | One filled accent (`Résumé`), one 1px outline (`LinkedIn`), one text link with underline offset (`GitHub`). Same three links, same order, same labels. This creates the first real hierarchy in the hero. |
| Status row | `pl-4 border-l-2 border-primary/40` + five color families: emerald, primary, purple, pink, amber | Keep every phrase, but render as one `mg-label` line with `·` separators; only the "Available" item keeps a dot, in the existing emerald. Remove the neon left border. |
| Profile card shell | `glass-panel rounded-2xl border border-primary/30` + `rotateX/rotateY` tilt + `perspective: 1200` | Flat `bg-[hsl(var(--mg-surface))] border border-[hsl(var(--mg-rule))] rounded-lg`. Remove the tilt (`useTransform`/`handleMouseMove` on the card) or cap it at ±2°. Static is recommended; the card is a portrait, not a toy. |
| Glint | `motion.div` with `glintBg`, `mix-blend-screen` | Delete. |
| Sparkles | Five `motion.span` dots with `boxShadow` loops | Delete. |
| Conic frame | `absolute -inset-[2px] ... conic-gradient(...)` rotating | Delete. Replace with the 1px border above. |
| Ambient glow | `-inset-4 ... radial-gradient(...) blur(20px)` pulsing | Delete. |
| Corner brackets | Four `border-l-2 border-t-2 border-primary` corners, pulsing | Delete. |
| Shine sweep | `group-hover` gradient sweep across the panel | Delete. |
| Scanlines | `repeating-linear-gradient` overlay + moving `h-12` scan line | Delete both. Keep the image's `filter: contrast(1.05) saturate(1.05)` if desired. |
| Image frame | `rounded-2xl p-[2px]` + rotating conic ring | `rounded-md border border-[hsl(var(--mg-rule))] p-2`; image `rounded-sm`. No rotating ring. |
| Top bar | `CORE UI` / live time / green `Online` with pulse | Keep the time (it is a real live signal). Labels mono; dot accent/emerald static. |
| Name tag | `neon-button` with animated `boxShadow` loop | Replace with `mg-label` caption below the image, e.g. existing `DEBDATTA PANDA` string in mono, no button chrome. |
| Bottom bar | Date in mono | Keep; it is editorial metadata already. |

**Keep:** typing sequence, role rotation, live clock/date, resume/LinkedIn/GitHub URLs, `aria-live` region, image `loading="eager"` + `decoding="async"` (do not regress LCP), section id `home`, grid order.

**Risk note:** the hero is identity. Implement it as a single commit so it can be reverted alone. Screenshot at 390 / 768 / 1440 in both themes.

---

### 4.3 AboutSection — `src/components/AboutSection.tsx` · M · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | `neon-button !px-5 !py-1.5 text-xs ...` badge + `text-4xl md:text-5xl font-display font-bold` | Badge → `mg-label` with accent dot and a 40px hairline after it. H2 → `mg-display text-4xl md:text-5xl`. The trailing `?` keeps `neon-text` → `text-[hsl(var(--mg-accent))]` (flat). |
| Terminal shell | `glass-panel neon-border overflow-hidden` | `bg-[hsl(var(--mg-surface))] border border-[hsl(var(--mg-rule))] rounded-lg`, no glow. |
| Terminal title bar | `terminal — about` + red/yellow/green dots | Keep the title string. Desaturate the three dots to `--mg-ink-3` or replace with a single mono `~/about` prefix. Do not add new copy. |
| Terminal body | `font-mono text-sm`; commands `text-primary`; outputs `text-muted-foreground`; block cursor `bg-primary animate-pulse-glow` | Commands `text-[hsl(var(--mg-ink))]`, outputs `text-[hsl(var(--mg-ink-2))]`, only the `$` prompt accent. Cursor: accent, opacity blink, no glow. Line-reveal motion stays. |
| Stats | `text-2xl font-display font-bold` values | `mg-display text-4xl`; labels `mg-label`; separate stats with a top hairline, not cards. Keep counters and `2+` etc. |
| Right panels | `glass-panel` blocks with primary icons | Paper surfaces + 1px rules; icons `--mg-ink-2`, accent only on the one primary link. |
| Motion | `x: ±40` slides on both columns | Reduce to `y: 12` + fade; keep `once: true`. |

**Keep:** terminal content array, typing cadence, stat counters, all copy, grid split.

---

### 4.4 JourneySection — `src/components/JourneySection.tsx` · M · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | `mb-16 text-center max-w-2xl mx-auto`; badge `MY JOURNEY`; H2 `font-display font-bold` | Left-align to the page grid (drop `text-center`/`mx-auto`), badge → `mg-label`, H2 → `mg-display`. Keep the exact heading string. |
| Filter chips | `rounded-full ... shadow-[0_0_18px_hsl(var(--primary)/0.4)]`, active `bg-primary/10`, `layoutId="journey-filter-pill"` | Keep the `layoutId` spring. Active: `border-[hsl(var(--mg-accent))] text-[hsl(var(--mg-accent))] bg-[hsl(var(--mg-accent-tint))]`; inactive: 1px `--mg-rule`, ink-2. Remove the shadow. |
| Filter label | `text-[11px] font-mono uppercase tracking-widest` + `LayoutGrid` | Keep; it is already the right voice (`mg-label`). |
| Spine | `bg-gradient-to-b from-primary via-accent to-[hsl(var(--neon-pink))] shadow-[0_0_20px_...]` | `bg-[hsl(var(--mg-rule))]`; a single 24px accent segment at the top of the spine. Keep `scaleY` reveal. |
| Stage cards | `glass-panel` / gradient borders; school names `font-display font-bold` | Paper card, 1px rule, `rounded-lg`; school name `mg-display text-2xl`; years `mg-label`; icon accent only when the stage is active. |
| Timeline nodes | Primary/purple shadows, `animate-ping` on ongoing | 8px dot: accent for active, rule for inactive; remove ping/glow loops. |
| Gallery | Thumbnails with neon borders | 1px rule, `rounded-sm`, no glow; keep lightbox/DocumentModal behaviour. |
| Motion | `y: 30`, long delays | Keep reveal, drop delays above 0.15s. |

**Keep:** stage data, filter logic, `role="tablist"`, keyboard support, gallery, all copy, timeline order.

---

### 4.5 TechStackSection — `src/components/TechStackSection.tsx` · M · H · M

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | `neon-button` badge `SKILLS`; H2 `font-display font-bold`; `neon-text` period | Badge → `mg-label`; H2 → `mg-display`; period flat accent. |
| HUD panel | `glass-panel neon-border p-6 h-full flex flex-col` | `bg-[hsl(var(--mg-surface))] border border-[hsl(var(--mg-rule))] rounded-lg`, no glow. This single change converts the "spaceship console" into a technical readout. |
| Status bar | `Module Active` + `animate-pulse-glow` dot; `ID: 001` primary | Keep both strings and the ID format. Dot static accent; ID mono ink-2. |
| Active name | `style={{ color: active.color, textShadow: '0 0 20px ...' }}` on a 4xl/5xl `font-display` | Remove the inline color and text-shadow. `mg-display text-4xl md:text-5xl text-foreground`. Category stays `mg-label`. |
| Mastery bar | `background: active.color; boxShadow: 0 0 10px` | Track `--mg-rule`, fill `--mg-accent`, no shadow. Keep the animated width. |
| Stat cells | Two bordered cells with `font-display` values | Ruled rows (top border only), `mg-display` values, mono labels. |
| Waveform | 24 `motion.div` bars with `Math.random()` in `animate`, `repeat: Infinity` | Replace with a static 24-tick rule (heights from a deterministic array) or delete. This removes a perpetual animation and a random re-render source. |
| Tech grid | Per-tech inline color, neon selected state | Text/icon in ink; a 4px accent square marks the selected tech. Color is no longer the selector — hierarchy is. |
| Radar | `SkillsRadar` multi-hue polygons | Mute to `--mg-rule` grid + accent polygon; one fill at 6–8% opacity. |
| Section rhythm | `pt-32 pb-12` | Keep; no spacing churn in this pass. |

**Keep:** tech array, levels, years, categories, active selection, radar data, keyboard/click behaviour.

**Risk note:** the rainbow is the section's identity. Keep one colored element visible (the accent square) so the section still feels alive; do not go fully monochrome.

---

### 4.6 ExperienceSection — `src/components/ExperienceSection.tsx` · L · H · M

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | badge `COMMAND CENTER`; H2 `Experience Logs.` with `neon-text` | Badge → `mg-label`; H2 → `mg-display`; the period flat accent. Keep the "logs" language; it earns the terminal metaphor. |
| Hacker toggle | `border-primary/50 bg-primary/10 shadow-[0_0_15px_rgba(0,255,65,0.2)]`; green terminal associations | Keep the control and its state. Inactive: 1px rule. Active: accent border + tint, **not** neon green. The hacker-mode content itself can keep its terminal styling. |
| Sidebar | `bg-gradient-to-b from-transparent via-primary to-transparent h-32` infinite `y` animation | Static 2px `--mg-rule` line; accent segment marks the active role. Delete the infinite laser. |
| Tabs | Active `border-primary/50 bg-primary/10` or `border-accent/50 bg-accent/10`; node `shadow-[0_0_12px_...]` | Active accent border + tint; inactive rule; node 8px accent. Remove all node shadows. |
| Bento cards | `glass-panel rounded-2xl`, `FolderLock` watermark at `opacity-10` | `bg-[hsl(var(--mg-surface))] border ... rounded-lg`; watermark at `opacity-[0.06]`. |
| Titles | `text-2xl md:text-3xl font-display font-bold` | `mg-display text-2xl md:text-3xl`. |
| Status chip | `border-primary/30 text-primary bg-primary/10` (or accent) | Mono chip, 1px rule, accent dot only. |
| Body type | `font-heading` descriptions, primary icons | Body ink-2; icons ink-3; accent only on the active/primary action. |
| Transitions | `rotateY: 90` spring — full card flip on tab change | Replace with `opacity + y: 8` over 200ms. Keep `AnimatePresence mode="wait"`. This is the biggest motion win on the page. |
| Radar | Recharts multi-color | Muted grid, accent data polygon. |
| Pending modal | `glass-panel`, glow | Paper sheet, 1px rule, same copy. |

**Keep:** experience data, tabs, hacker mode, keyboard handling, card order, certificates, all copy.

**Risk note:** hacker mode likely toggles inline colors deeper in the file; audit it in both themes after the pass. Do not delete the mode.

---

### 4.7 ProjectsSection — `src/components/ProjectsSection.tsx` · L · H · M

The 3D carousel stays. It is a real interaction and a differentiator; the enhancement changes what the cards are made of, not how they move.

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | `neon-button` badge `WORK`; H2 `Projects` + `neon-text` period | Badge → `mg-label`; H2 → `mg-display`; period flat accent. |
| Carousel geometry | `carousel-3d-container` / `carousel-3d` / `memory-card-3d` / `card-inner-3d` | No geometry change. Optional: cap drag inertia slightly to reduce motion sickness; treat as a separate, reversible tweak. |
| Front face surface | `p-4 ... bg-card/10 backdrop-blur-sm` + `card-glow-3d` | `bg-[hsl(var(--mg-surface))]` solid, no blur. Remove `card-glow-3d` (CSS) or reduce to a 1px inset rule. |
| Front label | `text-[10px] font-display tracking-widest text-primary` + `textShadow` | `mg-label text-[hsl(var(--mg-accent))]`, no text-shadow. |
| Ongoing badge | Amber border/glow + `animate-pulse` | Keep the `● Ongoing` string; drop the glow and pulse, use an amber dot + 1px rule. |
| Card title | `text-lg font-display font-bold` | `mg-display text-xl`. |
| Image frame | `rounded-lg bg-background/80 h-[140px]`, `object-contain p-1` | `rounded-sm border border-[hsl(var(--mg-rule))] bg-[hsl(var(--mg-paper))]`; keep `object-contain` so screenshots are not cropped. |
| Tech chips | `border-primary/30 bg-primary/10 text-primary/90` | `border-[hsl(var(--mg-rule))] text-[hsl(var(--mg-ink-2))]`, no fill, mono. |
| Preview | Italic sans, 10px, `text-muted-foreground/80` | Non-italic, 11px, ink-2; keep `line-clamp-2`. |
| Back face | `bg-card`; spinning rings "Quantum Tech Core" with `animate-[spin...]`; heavy text-shadow | Paper surface; delete the three spinning rings and the text-shadow. Keep the back description and the flip. |
| Card buttons | Primary pills | Underline links / 1px chips; one accent action. |
| Bottom CTA | `rounded-2xl border-primary/30 p-10` + gradient blob | Ruled paper block with a single accent link; keep copy and destination. |

**Keep:** carousel, drag, flip, keyboard/ARIA, 3D transforms, all project data, images, modal triggers, scroll behaviour.

**Risk note:** the flip uses `backface-visibility` and transforms; changing the faces' background must not introduce transparency that lets the back face show through. Test front/back at 0° and 180°, both themes.

---

### 4.8 ProjectDetailModal — `src/components/ProjectDetailModal.tsx` · M · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Shell | `rounded-2xl border border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl` + inline `boxShadow: 0 0 60px hsl(var(--primary)/0.1)` | `rounded-lg border border-[hsl(var(--mg-rule))] bg-[hsl(var(--mg-surface))]`, no blur, no glow. Keep `max-h-[90vh]`, scroll, focus trap, `aria-modal`, `aria-labelledby`. |
| Header | `w-14 h-14 rounded-xl bg-primary/10 border border-primary/30` icon tile | Flat 40px tile, 1px rule, icon ink-2; or drop the tile and keep the icon. Title → `mg-display text-2xl md:text-3xl`. |
| Key details | `grid-cols-2 md:grid-cols-4` cards `bg-muted/30 border` | Four cells separated by rules: mono label, serif value. No fill. |
| Section headings | `text-lg font-display font-bold` + 20px lucide icon | `mg-label` (mono, uppercase) + 16px icon in ink-3; or no icon. This is the "case-study document" move. |
| About subheads | `text-sm font-display font-bold text-primary uppercase tracking-wider` | `mg-label text-[hsl(var(--mg-accent))]`. Keep Problem / Solution / Goals / Engineering / Impact order. |
| Chips | `rounded-full bg-muted/40 border ...` / `rounded-full border-primary/20 bg-primary/5` | `rounded-sm` 1px rule; tech chips mono; no fill. |
| Gallery | Rounded images | `rounded-sm`, 1px rule. |
| Motion | `initial={{ y: 40, scale: 0.95 }}` 400ms | `y: 12`, fade, 220ms. Keep exit. |

**Keep:** dialog semantics, Escape/click-outside close, focus restore, all content sections, team, achievements, links.

---

### 4.9 AchievementsWall — `src/components/AchievementsWall.tsx` · M · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | badge `awards.badge`; H2 `font-display font-bold` | Badge → `mg-label`; H2 → `mg-display`; period flat accent. |
| Marquee | `marquee-row`, `marquee-track`, gradient masks | Keep the rails and the pause-on-hover behaviour. No new animation. |
| Card shell | `glass-panel neon-border p-3 sm:p-4 ... hover:scale-[1.02]` | `bg-[hsl(var(--mg-surface))] border border-[hsl(var(--mg-rule))] rounded-lg`; hover: border accent + `translateY(-2px)`, **no scale**. |
| Card preview | `linear-gradient(135deg, primary/neon-purple/neon-pink ...)` + four corner brackets + `Sparkles` | Flat `--mg-surface-2` block with a 2px accent top rule, issuer mono, date mono. Delete brackets and sparkles. |
| Title | `font-display text-sm` | `mg-display text-lg`; clamp stays. |
| Tag | `rounded-full border-border/60` | `rounded-sm` mono, 1px rule. |
| Verified row | `text-primary` + `BadgeCheck` | Ink-2 with a small accent check; "View" becomes a mono underline link. |
| Document modal | `bg-background/80 backdrop-blur-md`; `bg-card rounded-2xl shadow-[0_0_50px...]`; dark `bg-black/40` viewer | Solid dim overlay (no blur), `rounded-lg` sheet, 1px rule, mono toolbar. Keep prev/next, swipe, Escape, scroll lock. |
| Pending state | `neon-button` | Accent text link or 1px button; same destination. |

**Keep:** all 24 certificates, names, issuers, tags, Drive URLs, marquee order, lightbox order, touch handlers.

---

### 4.10 ConnectSection — `src/components/ConnectSection.tsx` · M · M · M

| Area | Current anchor | Enhancement |
|---|---|---|
| Header | badge `CONTACT`; H2 `font-display font-bold` | Badge → `mg-label`; H2 → `mg-display`; period flat accent. |
| Form shell | `glass-panel neon-border p-8 space-y-6` | Paper surface, 1px rule, `rounded-lg`, no glow. |
| Fields | `fieldClass`: `bg-input/50 border rounded-lg ... focus:ring-1`; error borders | `bg-transparent border-[hsl(var(--mg-rule))] rounded-md`, focus `border-accent` + 2px offset ring (not `ring-1` inside). Error keeps `destructive`. |
| Labels | `text-xs font-mono uppercase tracking-widest` | Keep; map to `mg-label`. Already correct. |
| Submit | `neon-button` | Solid accent, `--mg-accent-ink` label; loading/success states unchanged. |
| Info card | `glass-panel p-8`; icons primary | Paper card; icons ink-3; links hover accent. |
| Socials | 2×2 `glass-panel` tiles + brand colors + `whileHover={{ scale: 1.03 }}` | Vertical ruled rows (icon, label, arrow); icons ink-2; hover accent arrow; no scale. Brand colors removed — one accent rule. |
| Pro tip | `border-primary/30 bg-gradient-to-br from-primary/5 via-background/40 to-[...purple]/5` | `bg-[hsl(var(--mg-accent-tint))]` with a 2px left accent rule; inline accent words → ink strong. |
| Calendly | `glass-panel neon-border`; iframe `filter: invert(1) hue-rotate(180deg)` | Paper frame; filter only in dark (`html.light` removes it). Keep lazy iframe and 760px height. |
| Booking link | accent pill "Open in new tab" | Mono underline link. |

**Keep:** validation, zod schema, EmailJS/mailto fallback, success animation, Calendly, all contact details.

**Risk note:** form focus styles are accessibility-critical. Verify visible focus in both themes and with keyboard only.

---

### 4.11 Footer — `src/components/Footer.tsx` · S · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Top rule | `border-t border-border/50 pt-10` | `border-t border-[hsl(var(--mg-rule))] pt-12`; align the three columns to the 12-col grid. |
| Meta | `text-xs text-muted-foreground font-mono` | Keep; use `mg-label` for the link row and location. |
| Links | `hover:text-primary ... uppercase tracking-wider` | `hover:text-foreground`; accent underline on hover; `tracking-[0.18em]`. |
| Location pill | `bg-primary/10 text-primary` | Mono accent text, no filled pill. |
| Watermark | `font-display font-black` + `linear-gradient(180deg, foreground/0.14, primary/0.10)` clipped text | `mg-display font-normal`, flat `text-[hsl(var(--mg-ink))]` at `opacity-[0.06]` (light) / `0.05` (dark). Keep the clamp size and `overflow-hidden`. |
| Colophon | `font-mono text-[10px]` | Keep; one accent slash or dot, no change to the string. |

**Keep:** year, name, links, location, watermark string, `pointer-events-none`.

---

### 4.12 CommandPalette — `src/components/CommandPalette.tsx` · S · M · L

| Area | Current anchor | Enhancement |
|---|---|---|
| Dialog shell | `CommandDialog` → `Command` root `rounded-md bg-popover`, wrapped by `DialogContent` (`bg-background ... sm:rounded-lg shadow-lg`) | Override to a smaller radius, 1px `--mg-rule`, flat shadow (or none). No blur is present today; do not add one. |
| Input | `CommandInput` default height/border | Taller (48px), mono placeholder, no inner ring; 1px bottom rule. |
| Group headings | `CommandGroup heading` default small muted | `mg-label` at 10px, accent index optional. |
| Items | `text-primary` icons on every row | Icons ink-3; hover/selected row uses `--mg-accent-tint` + accent left bar. Keep `text-primary` for nothing. |
| Separators | `CommandSeparator` | Hairline `--mg-rule`. |
| Footer | `bg-muted/30 border-t`; `kbd` chips | Transparent, top rule; kbd `rounded-sm border` mono 10px. |
| Width | Default dialog width | Keep; no layout change. |

**Keep:** all commands, groups, order, keyboard navigation, search, theme/intro/links, focus restore. This is the cheapest high-impact "OS" moment on the site.

---

### 4.13 CanvasBackground — `src/components/CanvasBackground.tsx` · S · H · M

| Area | Current anchor | Enhancement |
|---|---|---|
| Dark palette | `accentColor: "#00f0ff"`, `bgGradientTop: "#03131a"`, `bgGradientBottom: "#010406"` | `#F07A55`, `#12100D`, `#0D0B09`. |
| Light palette | `accentColor: "#e2553d"`, `#fdfbf8` → `#f2ece5` | `#B24328`, `#FAF7F1` → `#F1EBE2`. |
| Particles | `glowAlpha: 1`, `shadowBlur = 8`, network lines at 0.15 | `glowAlpha: 0.35` dark / `0.25` light; `shadowBlur = 0`; network lines 0.06–0.08. |
| Pixel field | `PIXEL_COUNT` soft squares with glow | Cut count by ~40%; no shadow. If the effect still reads as "digital rain", drop the pixel layer entirely and keep one soft accent bloom plus the vignette. |
| Vignette | dark `0.65`, light `0.4` | `0.45` / `0.22`; the paper should feel lit, not framed. |
| Perf guard | already pauses on `document.hidden` and draws one static frame for reduced motion | Add: if `matchMedia('(max-width: 768px)')` or `navigator.deviceMemory <= 4`, render **one** static frame and never start the loop. Same canvas, no CLS. |
| CSS fallback | none | The canvas is `fixed inset-0 z-0`; keep a `--mg-paper` body background so a skipped canvas still looks intentional. |

**Keep:** `aria-hidden`, pointer-events none, theme subscription, resize handling, reduced-motion path.

**Risk note:** this is the cheapest performance win in the map, but verify the hero contrast after the background warms up. The content already has no glass scrim in places.

---

## 5. Three waves

### Wave 1 — Quick wins (one sitting, low risk)

> Goal: the page stops shouting "neon template" in the places a visitor sees first and last, without touching any interaction.

| Order | Item | Why first | Done when |
|---|---|---|---|
| 1 | Add `--mg-*` tokens + `.mg-display` / `.mg-label` / `.mg-rule` utilities | Everything else consumes them | Tokens exist in both themes; no visual change on their own |
| 2 | Section-header pattern across About, Journey, Tech, Experience, Projects, Achievements, Connect | Seven sections gain the editorial voice at once, with no layout change | Every H2 is serif; every badge is a mono label; accent periods are flat |
| 3 | Navbar flatten + active rule | First 3 seconds; removes ripples/pulse | Active state is a 2px accent rule; no glow; links keyboard-visible |
| 4 | Footer watermark + colophon | Last impression, single file | Watermark is flat serif; links use one accent |
| 5 | Command palette surface | Cheap, high-signal "OS" moment | Open with `Ctrl/Cmd+K`; paper sheet, mono groups, accent selection |
| 6 | Canvas palette + perf guard | Warms the whole page and protects LCP | No cyan; no shadow blur; static frame on mobile/reduced motion |

**Verification:** both themes, 390/768/1440, keyboard tab order, no console errors, no horizontal scroll. Contrast spot-check on ink-2 labels.

### Wave 2 — Signature enhancements (the actual Monograph feel)

> Goal: three surfaces carry the identity — hero, project cards, evidence sections.

| Order | Item | Why | Done when |
|---|---|---|---|
| 1 | Hero de-cyber + CTA hierarchy | The single biggest perceived change | Serif H1, one accent word, 1 primary CTA, one mono status line, flat portrait card |
| 2 | Project card faces (front + back) | The work should look like case studies, not arcade cards | No glow, no rings, paper faces, mono chips; flip and drag still work |
| 3 | Tech stack HUD | Converts "spaceship" into "instrument" | No rainbow title, no glow bar, static meter |
| 4 | Experience dashboard | Highest density of neon, biggest calm-down | One accent active state, static spine, fade transitions, serif titles |
| 5 | Achievements cards | 24 repeated cards amplify any noise | Paper cards, flat placeholders, no brackets/sparkles |

**Verification:** screenshot diff per component; test flip/tabs/marquee/modals; reduced-motion pass; confirm no new layout shift.

### Wave 3 — Polish and parity

> Goal: the remaining sections and the system edges.

| Order | Item | Done when |
|---|---|---|
| 1 | About terminal + stats | Paper terminal; prompt-only accent; serif stats |
| 2 | Journey timeline + chips | Hairline spine; accent-only active chip; serif school names |
| 3 | Connect form + socials + Calendly frame | Focus rings pass AA; no colored brand tiles; Calendly readable in both themes |
| 4 | Project detail modal | Flat sheet; ruled key details; mono section labels |
| 5 | Motion + a11y audit | No infinite glow loops remain in scope; reduced motion respected; `aria-current` on nav |
| 6 | Dead-code pass | Every removed effect's CSS/JS is gone; Orbitron import audit; no orphan classes |
| 7 | Dark/light parity | Every touched component screenshotted in both themes; no `.light !important` regressions |

**Explicitly not in any wave:** new sections, new copy, new pages, a full dock-based navigation, a cursor trail, WebGL, or a global theme replacement. The dock is shown in the sample sheet only as an optional Wave 3+ exploration.

---

## 6. Cross-cutting rules

1. **Never edit `--primary` globally in this pass.** Touched components use `--mg-*`; untouched components keep the current teal/purple system until they are migrated. This keeps the site coherent during a staged rollout and prevents a half-swapped palette.
2. **Never delete the `.light` `!important` block early.** It is the safety net for untouched components. Remove rules only after their last consumer is migrated.
3. **One accent per viewport.** Vermilion marks the active item, the primary action, or the one data point that matters. Status green/amber are allowed only as 6px dots, never as fills.
4. **Rules, not shadows.** Depth comes from a 1px `--mg-rule`, a surface step (`paper → surface → surface-2`), and spacing. No `box-shadow` glow; one soft shadow is allowed on overlays and the dock.
5. **Serif is display only.** Body stays Space Grotesk; metadata stays JetBrains Mono. Do not set serif on paragraphs.
6. **Motion budget:** one signature motion per component. Hero keeps typing; Projects keeps the flip; Journey keeps the spine reveal; everything else fades or slides ≤12px.
7. **No content edits.** If a change requires a new string, it is out of scope. Section numbering in this document is documentation, not new UI copy.
8. **Reduced motion is the default path, not a fallback.** Any new animation must have a static equivalent that still communicates state.
9. **Touch targets stay ≥44px.** Flattening borders must not shrink hit areas.
10. **Each component is its own commit.** The map is ordered so any row can be reverted without unpicking another.

---

## 7. Acceptance checks

- [ ] `git status` shows no changes under `src/`, `index.html`, `package.json`, `vite.config.ts`, `tailwind.config.ts`, or assets.
- [ ] All 13 rows in §3 have a matching detail block in §4.
- [ ] Every proposed class in §4 exists in the named file (or is a new utility defined in §2).
- [ ] No new copy, no deleted sections, no reordered sections.
- [ ] Light and dark both pass the contrast pairs in §2; focus rings visible on every interactive element.
- [ ] Reduced-motion emulation: no infinite loop, no typing jank, no marquee that cannot pause.
- [ ] 390px: no horizontal overflow; hero portrait does not push the CTA below the fold more than today.
- [ ] Project flip, experience tabs, journey filters, certificate lightbox, command palette, and contact form all still work.
- [ ] All removed effects have their CSS/props removed too (no dead `card-glow-3d`, no orphan ripple state).

---

## 8. The sample sheet

[`mockup.html`](./mockup.html) is **not a page mockup** and must not be read as one. It is a specimen sheet containing four components only:

| Specimen | Mirrors | What it proves |
|---|---|---|
| Navbar (rest + scrolled) | `Navbar.tsx` | The pill bar can be flat, the active item can be a rule, and the right cluster can be one quiet group |
| Project case-study card (front + back) | `ProjectsSection.tsx` | The 3D card's faces survive a paper restyle without losing hierarchy |
| Floating dock | optional navigation exploration | A dock can be quiet; it is not a required deliverable |
| Section header | the shared `mb-16` header block in seven sections | Serif title, mono eyebrow, hairline, one accent period |

It uses the same tokens as §2, has one light/dark toggle, honours `prefers-reduced-motion`, and contains no page-level hero, About, timeline, or footer composition.

---

## 9. Hand-off note

If only one hour is available, do **Wave 1, items 1–3**: tokens, section headers, navbar. That alone changes the page's voice from "neon dashboard" to "editorial portfolio with a technical shell" while leaving every feature intact.

If only one component can be changed, do **HeroSection**. It carries more identity than the other twelve combined, and its edit is fully reversible.

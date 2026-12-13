# Theme Lab — 04 Do / Don't

Implementation guardrails for the build thread. When a decision is not covered here, choose the **quieter, more legible** option.

## Do

- **One accent, one job.** Vermilion (`#B24328` / `#F07A55`) marks links, active states, indices, and a single primary CTA per view. If three things on screen are accent-colored, two are wrong.
- **Let type carry the design.** Instrument Serif at 40px+ is the personality. Hierarchy comes from size, weight, and space — not from color, boxes, or effects.
- **Author dark first-class.** Every new component gets light and dark values from tokens, tested side by side before merge. No `filter: invert`, no override blocks.
- **Use hairlines and space to separate.** 1px `--line`, 8px rhythm, section padding `clamp(64px, 9vw, 160px)`. Whitespace is intentional, not leftover.
- **Keep a static, readable base.** Remove every decorative layer and the page must still communicate: hero, proof, project, contact.
- **Show evidence.** Every project card carries 2–3 real metrics (latency, users, accuracy, cost). Experience entries end with an outcome, not a duty list.
- **Gate pointer effects.** `(pointer: fine)` **and** `(prefers-reduced-motion: no-preference)`. Touch and reduced-motion users get the static design, not a broken one.
- **Make the dock a duplicate, never a replacement.** Same links, same order, same `aria-current` as the top nav, 44px targets, labels on focus.
- **Ship honest widgets.** Local time, cached GitHub activity with a static fallback. If data fails, show "activity unavailable" — never stale numbers pretending to be live.
- **Write focus styles once.** 2px `--focus`, 2px offset, `--focus-on-accent` on accent fills. Test with keyboard only, in both themes.
- **Respect the budget.** No new runtime dependency. Pointer listener, IntersectionObserver, one `fetch` + cache. Images lazy with fixed aspect ratios.
- **Keep labels visible.** Sentence case, 14px, above inputs. Error text plus icon plus `aria-invalid`; never color-only.
- **Prefer one strong idea per section.** Hero: name. Proof: numbers. Work: one card done well. Contact: one action.

## Don't

- **No Orbitron, no neon glow, no `text-shadow`, no colored shadows.** The cyber layer is retired.
- **No gradients as decoration.** The only allowed gradient is a flat-safe image scrim.
- **No second accent.** Green/amber/red are status-only, never brand.
- **No glass everywhere.** Blur is allowed on the dock and top bar at ≥768px, one layer, with a solid fallback. Cards are opaque.
- **No 3D tilt, parallax text, glint sweeps, or cursor trails across the page.** At most, the hero wipe. Motion should be felt, not watched.
- **No hover-only actions or content.** Case-study CTAs, dock labels, and tooltips must work on focus and tap.
- **No auto-playing marquees or looping animations in the viewport.** A single entrance per section, then stillness.
- **No uppercase buttons, no letter-spaced paragraphs, no justified text.**
- **No faux-bold serif.** Instrument Serif ships regular only; use size and italic instead of synthetic weight.
- **No full desktop metaphor.** No draggable windows, taskbar, boot sequence, or desktop icons.
- **No fake proof.** Placeholder numbers must be replaced with real ones or removed before launch.
- **No animation on `height`, `top`, `filter`, or `box-shadow`.** Transform/opacity only.
- **No `outline: none` without a visible replacement.** No focus traps outside modals.
- **No dashboard density.** The OS is chrome, not a control panel; max two widgets.

## Review checklist (paste into the PR)

- [ ] Light and dark screenshots for every changed section.
- [ ] Keyboard pass: skip link, nav, dock, cards, modal, palette.
- [ ] 320px width + 200% zoom: no overflow, no clipped serif descenders.
- [ ] `prefers-reduced-motion: reduce`: wipe, reveals, marquee, dock spring all gone.
- [ ] Contrast tool run on new pairs; zero AA failures.
- [ ] No `!important` added; no `neon-*`/`glass-panel` classes reintroduced.
- [ ] Mobile LCP measured; dock blur disabled below 768px.
- [ ] All new copy sentence case; no lorem ipsum; no invented metrics.

## Decision rule

> If a detail does not make the work easier to understand or the craft more credible, remove it.

That rule, not the mockup, is the source of truth when the two disagree.

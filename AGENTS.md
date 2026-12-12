<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Apex Logistics — Home Page Technique Playbook

Scope: **only the home page** (`src/app/page.tsx`) and the components it renders.
Purpose: rebuild this exact look, motion and sequencing in another project, technique by technique.

Home composition order:

```
Navbar
Hero              → video hero + char headline
IntroStatement    → word-mask statement
Services          → hairline card grid
TextMask          → 300vh sticky SVG-mask zoom
ImageReveal       → clip-path wipe + stats
HorizontalScroll  → sticky card stack (vertical scroll)
Process           → sticky header + timeline
About             → char quote + image wipe
CTASection        → glow + buttons
Footer            → marquee + link grid
```

All interactive files are `'use client'`. Styling is **CSS Modules** (`*.module.css`) over a **global token layer** in `src/app/globals.css`; Tailwind v4 is imported but almost unused.

---

## 1. Stack & foundation

| ID | Technique | Where | Port note |
|----|-----------|-------|-----------|
| F1 | Version-pinned stack | `package.json` | Next 16.2.2, React 19.2.4, GSAP 3.14, Lenis 1.3, Framer Motion 12.38. Do not mix Motion and Framer APIs; both `motion` and `framer-motion` are installed but the code imports from `framer-motion`. |
| F2 | Design-token layer | `globals.css` `:root` | Port the whole block. Dark `#0A0A0A`, light `#F5F2ED`, accent `#C8B89A`; text muted is white at 60 % / 35 % alpha. |
| F3 | Fluid type scale | `globals.css` | Every size is `clamp()`: display `clamp(3.5rem, 8vw, 9rem)`, h1 `clamp(2.8rem, 6vw, 7rem)`, down to caption. Port as-is; it removes most media queries. |
| F4 | Fluid spacing | `globals.css` | `--px: clamp(24px, 4vw, 64px)` (page gutter), `--section-gap: clamp(100px, 15vh, 200px)`. Mobile overrides `--px: 20px`, gap `80px`. |
| F5 | Font pairing via `next/font` | `layout.tsx` | Inter (Google, weights 300–900) for UI/mono-ish labels; two local Jozsika faces (`public/fonts/*.ttf`) for display and copy. Expose each as a CSS variable and map them in `:root` (`--font-heading`, `--font-copy`, `--font-body`). |
| F6 | Global reset + smooth-scroll contract | `globals.css` | `html { scroll-behavior: auto }` because Lenis owns scrolling. Include the `.lenis`, `.lenis-smooth`, `.lenis-stopped`, `[data-lenis-prevent]` helpers or Lenis will fight native CSS. |
| F7 | Sweep-fill button | `globals.css` `.btn` | Transparent button, 1 px `currentColor` border, `overflow:hidden`; `::before` is a `currentColor` block at `scaleX(0)` from `left center`, hover → `scaleX(1)` over 0.6 s expo. Label sits at `z-index:1` and swaps color on hover. Variants: `.btn-light`, `.btn-dark`, `.btn-accent`. |
| F8 | Section eyebrow label | `globals.css` `.section-label` | Uppercase, 0.2 em tracking, accent color, 40 px rule drawn with `::before`; CTA adds a trailing rule with `::after`. |
| F9 | Branded chrome | `globals.css` | 4 px scrollbar in `--accent-dim`, accent `::selection`. Small effort, strong identity. |

Porting order: tokens → fonts → reset/scroll contract → buttons/labels. Everything else depends on them.

---

## 2. Boot & navigation sequencing (the spine)

The page does not animate on mount. It waits for a **preloader → media → screen-ready** handshake, then every section plays. Rebuild this first or entrance animations fire behind the loader.

| ID | Technique | Where | How it works |
|----|-----------|-------|--------------|
| B1 | App-shell orchestrator | `AppShell.tsx` | Decides whether the opening preloader is needed (first load, or no active page transition). Waits **two `requestAnimationFrame`** callbacks so layout is painted, then waits for media. |
| B2 | Media-ready gate | `lib/page-media.ts` | Tracks every `video[data-apex-await-loader="true"]`; resolves when `readyState >= HAVE_FUTURE_DATA`, or on `loadeddata` / `canplay` / `error`, with a **15 s timeout**. Prevents the hero from revealing over a black video frame. |
| B3 | Event-bus choreography | `lib/page-media.ts` | Three CustomEvents on `window`: `apex:page-media-ready` (detail `{pathname}`), `apex:screen-ready`, and `apex:transition-navigate` (detail `{href}`). Export the names as constants so no typos. |
| B4 | Counter preloader | `Preloader.tsx` | Tweens a **plain object** `{value}` with `onUpdate: setCounter`, not React state directly. 0→92 over 2.2 s, then 100 in 0.35 s when `isReady`. Progress bar is `scaleX` with `transform-origin:left`. Exit: logo/counter/bar fade + `y:-30`, staggered 0.05, then panel `yPercent:-100` over 1 s `power4.inOut`. |
| B5 | Counter-safe exit race | `Preloader.tsx` | `introCompletedRef` and `readyRef` mean "ready arrived before intro finished" is handled; `exitStartedRef` makes the exit idempotent. Copy this pattern for any async loader. |
| B6 | Opening skip flag | `Navbar.tsx`, `PageTransition.tsx` | `sessionStorage['apex-opening-loader-seen']`. First load: nav enters at 3.2 s (after preloader). Later navigations: 0.6 s, no long delay. |
| B7 | Page-transition overlay | `PageTransition.tsx` | Full-screen fixed overlay (`z-index:10000`) with the same logo/counter. Capture-phase `click` listener intercepts internal links. Plays a **fake 2.2 s load**, calls `router.push()` at the end, then only closes after `apex:page-media-ready` reports the **target pathname** and `usePathname()` equals it. Exit slides `yPercent:-100`. |
| B8 | Link interception | `PageTransition.tsx`, `TransitionLink.tsx` | Skip: modified clicks, `#hash`, `mailto:`, `tel:`, `target=_blank`, `download`, `data-transition="false"`, cross-origin, same path. `TransitionLink` wraps `next/link`, prevents default itself, and dispatches `apex:transition-navigate`; `PageTransition` listens and starts the overlay. |
| B9 | State flags as data attributes | `AppShell`, `PageTransition`, `Hero` | `data-apex-preloader="active"`, `data-apex-transition-active="true|false"`, `data-apex-await-loader="true"`. Selectors are exported constants (`ACTIVE_*_SELECTOR`) so gating logic never hard-codes strings. |
| B10 | z-index contract | global | nav `1000` < mobile menu `999` (menu under the nav bar) < preloader `9999` < page transition `10000`. Keep this ladder. |

**Gating pattern used everywhere:**

```ts
gsap.set(target, { yPercent: 120 });
const play = () => { /* guard + tween */ };
window.addEventListener(SCREEN_READY_EVENT, play);
if (!document.querySelector(ACTIVE_PRELOADER_SELECTOR) &&
    !document.querySelector(ACTIVE_TRANSITION_SELECTOR)) play();
```

Always pair it with `removeEventListener` and `gsap.killTweensOf(...)` on cleanup.

---

## 3. Smooth scrolling

| ID | Technique | Where | Port note |
|----|-----------|-------|-----------|
| L1 | Lenis ↔ GSAP ticker sync | `SmoothScroll.tsx` | Create Lenis with `duration:1.2`, expo-out easing, vertical wheel; `lenis.on('scroll', ScrollTrigger.update)`; drive `lenis.raf(time*1000)` from `gsap.ticker`; `gsap.ticker.lagSmoothing(0)`. |
| L2 | Single scroller | `SmoothScroll.tsx` | Lenis is created once at the root and destroys on unmount. Never create a second instance in a section. |
| L3 | Anchor scrolling | `Navbar`, `Hero` | In-page links call `element.scrollIntoView({ behavior:'smooth' })`. Lenis's CSS contract keeps this from double-smoothing. |

---

## 4. Navbar

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| N1 | Fixed nav + scroll threshold | `Navbar.tsx` | `position:fixed`, passive `scroll` listener, `setScrolled(window.scrollY > 80)`. Do not use scroll events for animation values — only for this boolean. |
| N2 | Shrink-to-pill glass shell | `Navbar.module.css` | At rest: full-width shell, transparent. Scrolled: shell width `min(980px, 100vw - 2*--px)`, padding 30 px, gap 28 px. A `::before` plate behind it: `rgba(10,10,10,.85)`, `backdrop-filter: blur(20px)`, 1 px white 5 % border, shadow, and **`scale3d(.62,.82,1)` → `1`** with opacity. This is the "pill condenses into existence" effect. |
| N3 | Nav entrance tween | `Navbar.tsx` | `fromTo(nav, {y:-100,opacity:0}, {y:0,opacity:1, duration: 1 or 0.6, delay: 3.2 or 0, ease:'power3.out'})`. Initial inline `opacity:0` avoids a flash. |
| N4 | Underline hover | `Navbar.module.css` `.link::after` | 1 px accent bar, `width:0 → 100%`, 0.4 s `cubic-bezier(.16,1,.3,1)`, anchored 4 px below text. |
| N5 | Desktop dropdown popover | `Navbar.tsx` + CSS | Absolute panel under the trigger, right-aligned, 18 px radius, 92 % black, `blur(24px)`, `transform-origin:top right`. Open with a timeline: `autoAlpha 0→1`, `y -10→0`, `scale .98→1` (0.28 s), then items `opacity/y` stagger 0.05 starting `-=0.16`. Close reverses and sets `display:none` in `onComplete`. |
| N6 | Reversible tween hygiene | `Navbar.tsx` | Before every open/close: `gsap.killTweensOf([panel, ...items])`. Without this, fast hovering leaves panels half-open. |
| N7 | Full-screen clip-path menu | `Navbar.module.css` `.mobileMenu` | Fixed 100 vh panel, `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` over 0.8 s `power4.inOut`; links rise `y:60` with 0.08 stagger; body `overflow:hidden` while open. Close 0.6 s then `display:none`. |
| N8 | Height-auto accordions | `Navbar.tsx` | Mobile Services/Company: `display:grid` → tween `height:0 → 'auto'` plus `autoAlpha`, items stagger. `overflow:hidden` + `pointer-events` toggled in `onComplete`. |
| N9 | Burger morph | CSS | Two 24 px lines; open state rotates ±45° and translates ±3.75 px. No SVG needed. |
| N10 | Dismiss rules | `Navbar.tsx` | Document `mousedown` closes dropdowns when the click is outside each shell; `Escape` closes all four menus. `aria-expanded` + `aria-controls` on every trigger. |
| N11 | Hash-aware links | `Navbar.tsx` | `getLinkHref('#x')` returns `#x` on home and `/#x` elsewhere. On home, preventDefault + smooth scroll; elsewhere, let navigation happen. |
| N12 | Mega-lite menu content | `Navbar.tsx` | Each dropdown has a head row ("Service Pages" / "Select a destination") and items with `strong` label + muted one-line description. Disabled items are spans at 34 % white. |

**Port gotcha:** `backdrop-filter` needs a semi-transparent background; the plate must be a pseudo-element so the nav itself stays layout-stable while the plate scales.

---

## 5. Hero

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| H1 | Full-bleed video hero | `Hero.tsx` + CSS | `height:100vh; min-height:700px` (`100svh` on mobile). Video wrapper is **120 % tall** to give parallax headroom; `object-fit:cover`, centered. `autoPlay muted loop playsInline preload="auto"` + `data-apex-await-loader`. |
| H2 | Dual scrim | CSS `.overlay` + `.bottomFade` | Top overlay is a 3-stop dark gradient (42 % / 18 % / 45 %). The bottom 50 % fades to near-solid `#0A0A0A` so the hero melts into the next dark section. Both `pointer-events:none`. |
| H3 | Gated entrance timeline | `Hero.tsx` | `gsap.set` sub `y:40/opacity:0`, CTA `y:30/opacity:0`, bg `scale:1.15/opacity:0`. On screen-ready: bg → `scale:1, opacity:.35` over 2 s; subtitle at `-=1.2`; CTA at `-=0.5`. `hasPlayedRef` prevents replays. |
| H4 | Video scroll parallax | `Hero.tsx` | `gsap.to(bg, { y:200, ease:'none', scrollTrigger:{ trigger:section, start:'top top', end:'bottom top', scrub:true }})`. Because the wrapper is 120 % tall and clipped by the hero, no edge is exposed. |
| H5 | Per-character masked headline | `AnimatedCharacterHeading` | See G1. Two lines (`Moving The` / `World Forward`), first-line/second-line split decided in the component. |
| H6 | Flanking-rule eyebrow | `Hero.module.css` `.label::before/::after` | Two 32 px accent-dim rules with 12 px gap, uppercase 0.25 em label. Collapses to 18 px on mobile. |
| H7 | In-page CTA | `Hero.tsx` | Prevent default and `document.querySelector('#services').scrollIntoView({behavior:'smooth'})`. Button uses the global `.btn .btn-accent`. |

---

## 6. Intro statement

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| I1 | Word-by-word mask reveal | `IntroStatement.tsx` | Framer Motion variants: parent `staggerChildren:0.05`; each word sits in an `overflow-hidden inline-flex` mask; inner span animates `y:'120%' → 0`, 0.8 s, custom ease `[.19,1,.22,1]`. Trigger `whileInView`, `viewport:{once:true, amount:0.2}`. |
| I2 | Accent rule draw | same | A 60 px × 1 px accent line animates `scaleX:0 → 1` with `transform-origin:center`. |
| I3 | Non-breaking spaces | same | Each word is followed by an explicit `&nbsp;` span marked `aria-hidden`, so wrapping and screen readers behave. |

This is the cheapest premium effect in the build: no GSAP, no layout thrash, just overflow masks + transform.

---

## 7. Services

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| S1 | Hairline grid | `Services.module.css` | 4-column grid with `gap:2px`; each card is solid white on a light section, so the gap reads as a 2 px divider. 4 → 2 columns at 1024 px → 1 at 640 px. |
| S2 | Hover invert card | CSS | Card transitions background/color over 0.5 s; hover turns the card dark, description muted, number and icon accent, and the bottom rule visible. The whole card is a link. |
| S3 | Animated underline | CSS `.cardLine` | Absolute bottom, 2 px accent, `scaleX(0)` from left → `1` on hover, 0.6 s expo. |
| S4 | Inline stroke icon set | `Services.tsx` `ICONS` | Four 32 px hand-written SVGs (`freight`, `warehouse`, `supply`, `delivery`), `stroke="currentColor"`, 1–1.2 px strokes, no fills except dots. No icon library. |
| S5 | Header + card stagger | `Services.tsx` | Inside `gsap.context(sectionRef)`: header `[data-header-fade]` elements `y:60/opacity:0 → 0/1`, stagger 0.15; cards `y:80`, stagger 0.12. Both ScrollTrigger `start:'top 80%'`, `toggleActions:'play none none none'`. |
| S6 | Character-reveal headline | `Services.tsx` | The title reuses the mask primitive with Framer: each char in an overflow mask, `y:'120%' → 0`, parent stagger 0.05. |
| S7 | Numbered eyebrow | — | Cards carry `01–04` above the icon; accent number on hover only. Keeps scanning order obvious. |

`gsap.context(..., sectionRef)` scopes selectors and `ctx.revert()` cleans every tween + ScrollTrigger on unmount.

---

## 8. TextMask (the signature section)

This is the most complex effect: **video is revealed as the light overlay zooms its letter holes open.**

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| M1 | 300vh scroll track + sticky stage | `TextMask.module.css` | Outer section `height:300vh`; inner `position:sticky; top:0; height:100vh; overflow:hidden`. Scroll progress across the outer section drives everything. |
| M2 | SVG alpha mask | `TextMask.tsx` | SVG `viewBox="0 0 100 100" preserveAspectRatio="none"`. Mask contains a **white full-size rect** plus the word groups. The overlay rect is filled with the page light color and masked by it; black letter shapes punch holes so the video below shows through the type. |
| M3 | Per-letter clipPaths | `TextMask.tsx` | For each letter, generate a `<clipPath>` with a `<rect>` of that letter's width; every `<text>` renders the **whole word** but is clipped to one letter slot. Result: letters can animate independently without splitting text nodes. |
| M4 | `textLength` justification | `TextMask.tsx` | `<text textLength={92} lengthAdjust="spacingAndGlyphs">` makes the word exactly span the intended width, so two rows (`GLOBAL` 92, `CONNECTED` 94) align optically regardless of font. |
| M5 | Scroll-driven zoom | `TextMask.tsx` | `useScroll({target:section, offset:['start start','end end']})`; `maskScale: [1,4,80]` at `[0,.55,1]`; `transformOrigin:'42.5% 20%'`. Zooming the masked light layer until the holes fill the frame reveals the video. Overlay opacity `[1,1,0]` at `[0,.9,1]`; video counterscales `1.16 → 1`. |
| M6 | Per-letter entrance | `TextMask.tsx` | Each clipped letter group gets `y:'120%' → 0`, 1.2 s, stagger 0.065, triggered once by `useInView(section, {once:true, margin:'-10% 0px'})`. |
| M7 | Reduced-motion fallback | `TextMask.tsx` | `useReducedMotion()` swaps scale to `[1,1.05,1.1]` — the mask still fades, but there is no violent zoom. |
| M8 | Mobile fallback | CSS | Entire section `display:none` ≤768 px. The hero already carries the video message. |
| M9 | Semantic heading | `TextMask.tsx` | Decorative SVG is `aria-hidden`; a `.srOnly` `<h2>` reads "Global Connected" and the section is labelled by it. |

**Port gotchas**
- Do **not** put `overflow:hidden` or a `transform` on an ancestor of the sticky frame.
- SVG `id`s are generated with `useId().replace(/:/g,'')`; duplicate ids across instances break the mask.
- Keep the clip rects ~7 px taller than the glyph box to avoid clipping ascenders.

---

## 9. ImageReveal

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| R1 | Clip-path bottom-up wipe | `ImageReveal.tsx` | Wrapper starts `clip-path: inset(100% 0 0 0)` (fully hidden) and animates to `inset(0% 0 0 0)`, 1.4 s `power4.inOut`, ScrollTrigger `start:'top 60%'`, play once. |
| R2 | Inner-image counter-scale | same | Image starts `scale:1.3` → `1`, 1.8 s `power3.out`, so the reveal feels like a camera settling. |
| R3 | Scrub parallax | same | Image `y:-80`, `scrub:true`, trigger `top bottom → bottom top`. Wrapper is `overflow:hidden` and the image is 120 % tall, so no gap appears. |
| R4 | Stat caption stagger | same | Three stat blocks + two 1 px vertical dividers; children animate `y:40/opacity:0`, stagger 0.1, at `top 85%`. Mobile stacks and turns dividers horizontal. |

---

## 10. HorizontalScroll — actually a sticky card stack

Name is misleading: the section scrolls **vertically**, cards stack and fade like a deck.

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| C1 | Sticky stack + overlap | `HorizontalScroll.module.css` | Each wrapper `min-height:162vh`; card `position:sticky; top:7vh`. Sibling wrappers use `margin-top:-74vh`, so the next card slides over the previous. Stack gets `padding-bottom:32vh`. |
| C2 | Per-card scroll transform | `HorizontalScroll.tsx` | Each card wraps in its own `useScroll({target, offset:['start end','end start']})`. Opacity `[0,1,1,.22,0]`, `y [96,0,0,-72]`, `scale [.965,1,1,.86]` at matching stops. This is a "card approaches, holds, recedes" envelope. |
| C3 | Inner image counter-scale | same | Image `1.12 → 1 → 1.03`; keeps the visual alive while the card scales down. |
| C4 | Stacking order | same | `style={{ zIndex: index + 1 }}` on wrappers, so later cards cover earlier ones. |
| C5 | Route string split | same | `route.split('->')` → origin / arrow / destination; falls back to the raw string if not two parts. Arrow is accent colored. |
| C6 | Card chrome | CSS | Light `#F5F2ED` card, 44 px radius, 1 px dark 8 % border, deep soft shadow, two columns (copy / image), pill tags for type + duration. |
| C7 | Reduced motion | same | `useReducedMotion()` neutralizes opacity/y/scale ranges (all constant). |
| C8 | Mobile fallback | CSS | ≤768 px: cards become static blocks in a 20 px-gap column; image first; radius 24 px. |

**Why it works:** long wrappers create scroll distance, sticky positioning pins the card, negative margins create the overlap, and transforms handle the fade — no horizontal pinning, no wheel hijacking.

---

## 11. Process

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| P1 | Sticky column header | `Process.module.css` | Two-column grid; header `position:sticky; top:30vh` while the steps column scrolls. Gives a pinned-title feel without pinning the section. |
| P2 | Timeline rail | CSS | Each step is a flex row: 10 px accent dot + 1 px vertical connector (`flex:1; min-height:60px`) + content. The last connector naturally ends the rail. |
| P3 | Per-step reveal | `Process.tsx` | `Array.from(steps).forEach((step,i) => fromTo(..., {scrollTrigger:{trigger:step, start:'top 85%'}, delay:i*.05}))`. Header children stagger 0.12. |
| P4 | Number + title hierarchy | — | Accent 0.7 rem number, large heading, muted 420 px-max description. |

---

## 12. About

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| A1 | Segmented character reveal | `About.tsx` | Quote is split into segments (`base`, `accent`, `.`) and each segment into characters, each in an overflow mask; inner `y:'120%' → 0`, parent stagger 0.035. Accent segment is colored. |
| A2 | Left-to-right image wipe | `About.tsx` + CSS | Image wrapper starts `clip-path: inset(0 100% 0 0)`, animates to `inset(0 0% 0 0)` over 1.4 s `power4.inOut` at `top 70%`. |
| A3 | Content fade stagger | `About.tsx` | Elements tagged `data-content-fade` (label, paragraphs, stats) rise `y:50/opacity:0`, stagger 0.15, at `top 80%`. |
| A4 | Stat row | CSS | Three stats over a 1 px top border, value in display face, label uppercase caption. |
| A5 | Big quote mark | CSS | A 4 rem accent `“` glyph, line-height .5, centered above the quote. |

The image wipe pairs well with the ImageReveal wipe but uses the opposite axis — keep both, they read as a system.

---

## 13. CTA section

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| X1 | Radial ambient glow | `CTASection.module.css .section::before` | 600 px circle centered behind content, `radial-gradient(circle, rgba(200,184,154,.06), transparent 70%)`. Pure CSS, no image. |
| X2 | Dual CTA | `CTASection.tsx` | Primary uses `.btn .btn-accent`; secondary is an anchor to a PDF (`target="_blank" rel="noreferrer"`) with `.btn .btn-light`. Both get the sweep fill from F7. |
| X3 | Content stagger | `CTASection.tsx` | Direct children `y:60/opacity:0`, stagger 0.15, trigger `top 70%`. |
| X4 | Label with trailing rule | CSS | `.section-label::after` adds the matching 40 px line so the centered composition stays symmetrical. |

---

## 14. Footer

| ID | Technique | Where | How to implement |
|----|-----------|-------|------------------|
| T1 | Infinite CSS marquee | `Footer.module.css` | Track holds the item list **twice**, `width:max-content; min-width:200%`, `animation: footerTicker 26s linear infinite`, translating `-50%`. Because the halves are identical, the loop is seamless. No JS. |
| T2 | Full-bleed breakout | CSS `.tickerBandBottom` | Inside a max-width container, force edge-to-edge with `width:100vw; margin-left:calc(50% - 50vw)`. Useful for any band that must escape the container. |
| T3 | Ticker typography | CSS | `clamp(2rem,5vw,4.25rem)`, uppercase, 0.18 em tracking, accent at **10 % alpha**, so it reads as texture, not content. `aria-hidden="true"` on the band. |
| T4 | Link architecture | `Footer.tsx` | Data-driven `Record<category, links[]>`: Services (4), Company (3), Resources (3, one external PDF). Internal links use `TransitionLink`; external opens a new tab; missing href renders a dimmed span. |
| T5 | Brand block + 3-col grid | CSS | `1fr 2fr` top grid (brand / links), links `repeat(3,1fr)` → 2 on mobile; bottom bar copyright + three inline social SVGs; year from `new Date().getFullYear()`. |
| T6 | Scroll reveal | `Footer.tsx` | Direct children of the container rise `y:40`, stagger 0.1, trigger `top 90%`. |
| T7 | Hover language | CSS | Text links and social icons transition to accent; no underline animation here, keeping the footer calmer than the nav. |

---

## 15. Shared motion system (use these rules everywhere)

| ID | Rule | Detail |
|----|------|--------|
| G1 | **Mask-reveal primitive** | `overflow:hidden` wrapper (inline-flex, `vertical-align:top`) + inner block; animate the inner `yPercent:120 → 0` (or `y:'120%'`). Works for chars, words, lines. Used in Hero, Intro, Services, About. This is the single most reusable pattern. |
| G2 | GSAP vs Framer split | GSAP: timeline choreography, scroll-scrub, clip-path, pinned/sticky sections, loaders. Framer: simple `whileInView` stagger and scroll-linked transforms. Do not animate the same property from both on one element. |
| G3 | One-shot scroll reveals | `toggleActions:'play none none none'` + `start:'top 80%'` (or 85/90 for lower blocks). Never replay on scroll-back; it reads as a bug. |
| G4 | Scrubs only for parallax | `scrub:true` is reserved for continuous position (hero bg, image parallax). Entrances always use `toggleActions`. |
| G5 | Easing vocabulary | GSAP: `power3.out` (UI), `power4.out` (reveals), `power4.inOut` (wipes/panels), `power2.inOut` (counters). Framer: `[.19,1,.22,1]` (expo-out), `[.22,1,.36,1]`. CSS: `cubic-bezier(.16,1,.3,1)` and `cubic-bezier(.76,0,.24,1)` for nav. |
| G6 | Duration bands | 0.22–0.35 s controls; 0.6–0.8 s UI/reveals; 0.8–1.2 s section entrances; 1.4–2 s image/video settling; 1 s panel exits. |
| G7 | Stagger bands | 0.035 (chars), 0.05 (words/menu items), 0.08 (mobile links), 0.1–0.15 (section blocks). |
| G8 | Cleanup contract | `gsap.context` + `ctx.revert()` for section tweens; `gsap.killTweensOf` for imperative toggles; remove every listener; destroy Lenis; cancel rAF ids. Without this, Next route changes leak ScrollTriggers. |
| G9 | `will-change` discipline | Only on continuously moving elements (`video`, card, char). Never blanket-apply. |
| G10 | Reduced motion | Implemented per-section (TextMask, HorizontalScroll) but **not globally** for GSAP timelines, the marquee or the preloader. When porting, add a `gsap.matchMedia('(prefers-reduced-motion: reduce)')` branch that sets final states instead of animating, and pause the ticker. |
| G11 | Accessibility gaps to fix on port | Mobile menu lacks focus trap/`inert`; decorative ticker is `aria-hidden` (good) but its duplicate list should be too; disabled footer items are spans (good); no skip link; videos are decorative (`aria-hidden`) so no captions needed; scroll lock only sets `overflow`, not `padding-right`, so desktop can shift. |
| G12 | Performance notes | Transform/opacity only; videos are remote Cloudinary MP4s with `preload="auto"`; images are plain `<img>` (not `next/image`) — switch to `next/image` when porting for responsive `srcset`; two marquee tracks animate constantly; the card stack creates 8 × 162vh of scroll — expect ~1300vh page height. |

---

## 16. Port checklist (order matters)

1. **Scaffold** Next (App Router, TS) + CSS Modules. Add GSAP, Lenis, Framer Motion.
2. **Tokens**: copy `:root`, reset, typography utilities, buttons, labels, scrollbar from `globals.css`.
3. **Fonts**: wire `next/font/local` + `next/font/google`, expose CSS vars, map to `--font-heading/body/copy`.
4. **SmoothScroll**: Lenis + GSAP ticker + `ScrollTrigger.update`.
5. **Boot chain**: `lib/page-media.ts` constants/helpers → `Preloader` → `AppShell` → `PageTransition` → `TransitionLink`.
6. **Navbar**: scroll state → pill shell → dropdowns → mobile clip-path menu → dismiss/aria.
7. **Hero**: video + scrims + gated timeline + parallax + char headline.
8. **Sections in DOM order**, porting each section's CSS with it. Do not port a TSX without its module.
9. **QA**: first load with slow network (media gate), fast repeat visit (sessionStorage), every internal link (overlay), back/forward (ScrollTrigger cleanup), 375 px (mobile fallbacks), keyboard only (Escape/aria), reduced motion.

---

## 17. Pitfalls that will break the rebuild

- Calling `window`/`document` during render or in a server component. Every animated file is `'use client'`.
- Starting entrance tweens immediately. Gate them on `apex:screen-ready`, or they play behind the preloader and the page looks static.
- Forgetting the **double rAF** before measuring/closing the loader.
- Using `overflow:hidden` on `html`/`body` as a scroll lock. Use Lenis `stop()`/`start()` or `overflow` on body only, and restore it.
- Registering ScrollTrigger more than once, or creating triggers outside `gsap.context` (they survive navigation).
- Putting a `transform`/`filter` on an ancestor of `position:sticky` — the sticky silently stops sticking.
- Two animations writing the same transform on one element (e.g. Framer `y` and a GSAP parallax). Split across wrapper/inner.
- Duplicate SVG mask ids in repeated components. Use `useId`.
- Autoplay video without `muted` + `playsInline`; iOS will refuse.
- Assuming the marquee is centered: it translates `-50%` of a duplicated track, so the duplicate list must be identical.
- Measuring `scrollY > 80` with a non-passive listener; always `{passive:true}`.
- Forgetting to `killTweensOf` before reversing a dropdown/accordion; fast interaction leaves it mid-state.

---

## 18. One-paragraph summary for an agent

Build a dark, editorial logistics home page on Next App Router. Put a Lenis smooth scroller at the root driven by the GSAP ticker, and a boot handshake (preloader → wait for tracked videos → `apex:screen-ready`) that gates every entrance. Wrap navigation in a click-intercepted overlay transition that waits for the destination's media before closing. The nav is a fixed bar that condenses into a blurred pill on scroll, with animated dropdowns and a clip-path mobile menu. The hero is a muted looping video with layered dark scrims, char-masked display type, and scrub parallax. Sections alternate dark/light and use one reusable primitive — an overflow mask with an inner element sliding from `yPercent:120` to `0` — for chars, words and headlines, with GSAP one-shot ScrollTriggers for blocks and clip-path wipes for images. The signature section is a 300vh sticky stage where an SVG-masked light overlay zooms open letter-shaped holes over a second video. Routes are a sticky, overlapping card stack driven by per-card scroll transforms. The footer is a CSS marquee with a full-bleed breakout, a link grid, and scroll-revealed columns. Use CSS custom properties for palette, fluid type and spacing, inline stroke SVGs for icons, and clean up every tween, trigger, listener and scroller on unmount.

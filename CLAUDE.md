# NOIRSUNLABS — Design & Brand Context

## Identity

NOIRSUNLABS is a premium web development agency. The visual identity is dark-first, typographically bold, and cinematically animated — targeting Awwwards-level quality.

## Tech Stack

- **Framework**: React 18.3.1 + Vite 5
- **Styling**: Tailwind CSS 3.4.14 + custom CSS (`src/index.css`)
- **Animation**: GSAP 3.14.2 + ScrollTrigger (scroll-driven, scrubbed timelines)
- **Font**: Inter (Google Fonts) — weights 300, 400, 700, 900
- **Base font-size**: `62.5%` on `<html>` (1rem = 10px)

## Brand Colors

| Token           | Hex       | Usage                                           |
|-----------------|-----------|--------------------------------------------------|
| Black           | `#000000` | Body background, primary dark                    |
| Near-black      | `#0c0c0c` | Cards, section backgrounds, overlays              |
| Dark text       | `#0a0a0a` | Heading text on light backgrounds                 |
| White           | `#ffffff` | Primary text on dark, scroll button, nav text     |
| Off-white       | `#f0eeea` | Muted text on dark backgrounds                    |
| Brand Red       | `#E8341A` | Primary accent — badges, highlights, CTAs         |
| Alt Red         | `#e03a28` | Hover/secondary red variant                       |
| Muted labels    | `rgba(255,255,255,0.35)` | Section labels on dark backgrounds |

## Typography Rules

- **Headings**: Inter 900 (Black), uppercase, negative letter-spacing (`-0.03em` to `-0.04em`)
- **Body / labels**: Inter 400–700, uppercase with wide tracking (`0.12–0.14em`)
- **Scale**: All sizes use `clamp()` for fluid responsiveness
- **Hero display**: Auto-fit to viewport width via ResizeObserver + `width: max-content`
- **Line-height**: 0.88–0.92 for display headings, 1.5 for body

## Section Architecture (render order in App.jsx)

| #  | Component          | Background | Key Animation                              |
|----|--------------------|------------|--------------------------------------------|
| 01 | Hero (App.jsx)     | Dark/image | GSAP clip-path top-to-bottom slide reveal  |
| 02 | AboutReveal        | Dark       | Scroll-driven text reveal + parallax images|
| 03 | CardReveal         | Dark       | Sticky card stack with scroll drop-in       |
| 04 | ReferralsSection   | White      | Badge fade, headline slide-up, SVG pop-in   |

Pattern: dark sections flow continuously, then contrast-break into white for Referrals.

## Animation Conventions

- **Scroll-driven**: Use GSAP ScrollTrigger with `scrub` (not toggleActions) for cinematic sections
- **Entrance**: `toggleActions: 'play none none reverse'` for lighter scroll-reveals
- **Easing**: `power2.out` / `power3.out` for entrances, `power2.in` for exits/acceleration
- **Stagger**: 0.08–0.12s between sibling elements
- **Duration**: 0.6–0.9s for reveals, never >1s for single elements
- **Transforms only**: Use `transform` + `opacity` + `clipPath` — never animate layout properties
- **Font readiness**: Always wrap setup in `document.fonts.ready.then(() => requestAnimationFrame(setup))`

## Interaction Patterns

- **Custom cursor**: RAF-smoothed (lerp 0.14), `mix-blend-mode: difference`, white ring (3.6rem) + dot (0.6rem)
- **Hover**: Dual-layer `translateY` slide (menu), subtle `y: -6px` lift (cards)
- **Scroll button**: White circle, black text, breathing animation

## Z-Index Scale

| Layer          | Value  |
|----------------|--------|
| Slides         | 0–2    |
| Overlay        | 3      |
| Vignette       | 4      |
| Film grain     | 5      |
| Heading zone   | 10     |
| Nav            | 20     |
| Custom cursor  | 9999   |

## CSS Architecture

- All custom styles live in `src/index.css` (not Tailwind utilities for complex sections)
- CSS variables: `--nav-h: 6.4rem`
- BEM-ish naming: `.rfs__badge`, `.rfs__line-wrap`, `.rfs__svg`
- Responsive breakpoints: 600px (mobile), 900px (tablet), desktop default
- `prefers-reduced-motion` respected on all animated sections

## Key Technical Patterns

- **Hero text auto-fit**: `width: max-content` on h1 + ResizeObserver measures `scrollWidth` vs container width to compute font-size ratio
- **SVG recoloring**: CSS `filter` chain to remap SVG fill colors (e.g., blue to brand red `#E8341A`)
- **Sticky scroll sections**: Outer section `height: 400–450vh`, inner `position: sticky; top: 0; height: 100vh`
- **Clip-path mask**: SVG `<clipPath clipPathUnits="userSpaceOnUse">` with `<text>` for text-masking effects
- **GSAP SVG transforms**: Use `svgOrigin` instead of `transformOrigin` for reliable SVG element transforms

## File Structure

```
src/
  App.jsx              — Hero section + top-level layout
  main.jsx             — React root
  index.css            — All custom styles
  sections/
    AboutReveal.jsx
    CardReveal.jsx
    ReferralsSection.jsx
  assets/
    hero-images/       — 6 .jpg hero backgrounds
    text.svg           — "Referrals" cursive SVG
```

## Design Principles

1. **Substance over flash** — every animation serves narrative purpose
2. **Typography is the hero** — large, bold, edge-to-edge headings
3. **Dark-first** — dark backgrounds establish premium tone; white used for contrast breaks
4. **Scroll as story** — scroll position drives the experience, not time-based playback
5. **Performance** — `will-change`, `transform`-only animations, lazy patterns

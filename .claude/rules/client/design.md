# Client — Design System (Dark-First Gaming UI)

## Overview

Liars Call uses a dark-first gaming UI with a Zoom-style layout. The design language is cinematic and immersive — dark surfaces, glowing accents, and high-contrast text. The design token system lives in `packages/ui/src/tokens/`.

## Layout Architecture

```
┌──────────────────────────────────────────────────┐
│                    Game Table                      │ ← Main game area
│                                                    │
│                  (card plays, bluff UI,             │
│                   cylinder animation)               │
│                                                    │
├────────────────────────────────────────┬───────────┤
│                                        │ Avatar    │ ← 240px wide strip
│                                        │ Strip     │   16:9 tiles
│                                        │           │   (face-tracked)
│                                        │           │
├────────────────────────────────────────┴───────────┤
│                  Bottom Toolbar (64px)              │ ← Mic, cam, chat, reactions
└──────────────────────────────────────────────────────┘
```

Layout constants from shared:

```ts
AVATAR_STRIP_WIDTH_PX = 240
AVATAR_TILE_HEIGHT_PX = 135  // 16:9 at 240px
TOOLBAR_HEIGHT_PX = 64
```

## Color Tokens

All colors are defined in `packages/ui/src/tokens/` with both dark and light variants. **Dark mode is the primary theme** — always design dark-first.

### Surfaces (dark mode)

| Token              | Value       | Use                          |
| ------------------ | ----------- | ---------------------------- |
| `bg.base`          | `#0D0F14`   | App background               |
| `bg.surface`       | `#161A23`   | Cards, panels                |
| `bg.elevated`      | `#1E2330`   | Elevated overlays, modals    |
| `bg.overlay`       | `rgba(0,0,0,0.72)` | Backdrop overlays    |

### Brand Colors

| Token              | Value       | Use                          |
| ------------------ | ----------- | ---------------------------- |
| `brand.primary`    | `#5B6EF5`   | Primary CTAs, focus rings    |
| `brand.danger`     | `#E84040`   | Elimination, Russian Roulette|
| `brand.success`    | `#2ECC71`   | Safe, survived               |
| `brand.warning`    | `#F5A623`   | Caution, timer warnings      |
| `brand.gold`       | `#FFD700`   | Premium, achievements         |

### Avatar Category Colors

| Category    | Color       | Use                             |
| ----------- | ----------- | ------------------------------- |
| Celebrity   | `#A78BFA`   | Purple accent for celebrity avatars |
| Animal      | `#34D399`   | Green accent for animal avatars |
| Politician  | `#60A5FA`   | Blue accent for politician avatars |

## Fonts

Three font families loaded via `next/font/google`:

| Role      | Family           | CSS Variable       | Use                              |
| --------- | ---------------- | ------------------- | -------------------------------- |
| Body/UI   | Inter            | `--font-sans`       | All body text, labels, UI        |
| Display   | Syne             | `--font-display`    | Headlines, game titles, hero text|
| Mono      | JetBrains Mono   | `--font-mono`       | Room codes, timer digits, stats  |

```tsx
// CORRECT — Syne for game title
<h1 className="font-display text-2xl font-extrabold">Liars Call</h1>

// CORRECT — JetBrains Mono for room code
<span className="font-mono text-lg tracking-wider">ABC-123</span>

// CORRECT — Inter (default) for body text
<p className="text-text-secondary text-sm">Waiting for players...</p>
```

## Glow Effects

Glow shadows are a key part of the gaming aesthetic. Use them for interactive feedback:

```ts
// From tokens
shadow.glow.primary = '0 0 16px rgba(91,110,245,0.5)'   // active player, focus
shadow.glow.danger  = '0 0 16px rgba(232,64,64,0.5)'     // elimination, danger
shadow.glow.gold    = '0 0 20px rgba(255,215,0,0.4)'     // premium, achievements
```

- Apply glow to the active player's avatar tile.
- Apply danger glow during Russian Roulette trigger pulls.
- Apply gold glow to premium avatar borders.
- **Never** apply glow to more than 2–3 elements simultaneously — it loses impact.

## Surface Hierarchy

```
App canvas (#0D0F14)
  └─ Game table panel (#161A23)
  └─ Avatar strip (#161A23)
       └─ Individual avatar tile (#1E2330)
            └─ Active player tile (#1E2330 + primary glow border)
  └─ Bottom toolbar (#161A23)
  └─ Modal/overlay (rgba(0,0,0,0.72) backdrop + #1E2330 content)
```

Use background color shifts for hierarchy — avoid borders for sectioning. Borders are only for:
- Focus rings (brand.primary color)
- Active player highlight (with glow)
- Form input outlines

## Tailwind Usage Rules

- Always use the token-based Tailwind classes defined in `tailwind.config.ts`.
- Never hardcode hex colors in `className` strings or `style` props.
- For dynamic styles that can't be Tailwind utilities, use CSS variables from the token system.

```tsx
// WRONG — hardcoded color
<div className="bg-[#161A23]">

// CORRECT — token class
<div className="bg-bg-surface">
```

## Animation & Motion

Use the motion tokens for consistent animation timing:

| Token               | Duration | Use                              |
| ------------------- | -------- | -------------------------------- |
| `motion.instant`    | 80ms     | Button feedback, micro interactions |
| `motion.fast`       | 150ms    | Hover effects, tooltips          |
| `motion.normal`     | 250ms    | Panel transitions, modals        |
| `motion.slow`       | 400ms    | Page transitions, avatar load-in |
| `motion.xslow`      | 600ms    | Cylinder spin, elimination anim  |

## Do / Don't Quick Reference

| Do                                                       | Don't                                              |
| -------------------------------------------------------- | -------------------------------------------------- |
| Use token-based Tailwind classes                          | Hardcode hex colors in className or style           |
| Use dark bg shifts for hierarchy                          | Use borders for section separation                  |
| Use glow effects sparingly for interactive feedback       | Apply glow to many elements at once                 |
| Use Syne for display text, Inter for body, Mono for codes| Mix font roles arbitrarily                          |
| Design dark-first, then adapt for light                   | Design for light mode and invert                   |
| Use the shared layout constants for dimensions            | Hardcode pixel values for avatar strip/toolbar      |
| Keep overlays semi-transparent with backdrop              | Use solid backgrounds for modals on dark surfaces   |

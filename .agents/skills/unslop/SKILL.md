---
name: unslop
description: >-
  Craft-focused UI design and frontend ideation skill. Use this skill whenever
  designing layouts, choosing color/typography systems, polishing components, or
  generating clean, non-generic frontend ideas free of AI "slop".
---

# Unslop — Frontend Design & Craft

Replace generic AI templates (glowing cards, purple gradients, emoji icons, hype copy) with intentional, editorial-grade product design.

## Core Design Principles

- **One Bright Element**: Give each screen one focal moment that carries color and visual weight; keep everything around it quiet.
- **Quiet Chrome**: Use a single tinted neutral ramp (warm paper, slate, or ink) with subtle `8%` hairline borders and one restrained accent.
- **Real Material**: Populate every preview, card, and table with realistic, domain-accurate copy and numbers—never "Lorem ipsum" or filler badges.

## Frontend Layout & Component Ideas

Choose patterns that fit the content rather than defaulting to a 3-column generic card grid:
- **News / Editorial Portal**: Asymmetric hero (lead story + compact top-stories rail), crisp category tabs, high-readability `65ch` article measure, sticky section headers, and clean byline/timestamp metadata.
- **Landing Page**: Clear value proposition above the fold, real interactive product preview instead of abstract blobs, social proof with concrete metrics, and a single primary CTA.
- **Dashboard / Workspace**: Fixed `240–280px` sidebar with `32–36px` nav rows, fluid main canvas (`max-width: 1440px`), tabular numbers (`font-variant-numeric: tabular-nums`), and muted chart gridlines.

## The 9-Pass Polish Order

1. **Spacing**: Strict `4px` grid (`4, 8, 12, 16, 20, 24, 32`). Keep inner padding smaller than outer gaps.
2. **Color**: One neutral ramp + three text roles (primary, secondary, muted) + one accent. Zero hue gradients on surfaces, zero gradient text, zero neon glows.
3. **Icons**: Zero emojis as UI icons. Use one consistent icon set (`16px` or `18px`, `1.5` stroke) matching text role color.
4. **Copy**: Direct, factual, sentence case. Zero exclamation marks, zero hype words (*supercharge, seamless, unlock, revolutionize*).
5. **Typography**: Weights `400` and `500` (rarely `600`). Create hierarchy through size, spacing, and contrast—not heavy `800/900` weights.
6. **Layout**: Intentional desktop proportions (`240–280px` sidebar, fluid content capped at `1440–1600px`) that adapt cleanly to `375px` mobile.
7. **Details**: Nested border radii (`R_inner = R_outer - padding`). Quiet keycaps and subtle hover states.
8. **Visuals**: Show real product UI, photography, or crisp data—never decorative orbs or floating grids.
9. **Motion**: Subtle, purposeful transitions (`0.2s cubic-bezier`) on `transform` and `opacity` only; no looping pulses or bounce overshoot.

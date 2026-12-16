---
name: ui-design-styles
description: >-
  Comprehensive guide to UI design styles (Editorial, Swiss/Minimalist, Bento
  Grid, Neo-Brutalism, Glassmorphism, Dark Tech, Soft UI, Maximalist, and
  Retro/Tactile). Use this skill when choosing, combining, or implementing a
  specific visual aesthetic for a website or app.
---

# UI Design Styles

Use this skill to select the right visual language for a project and translate it into accurate CSS tokens, typography, surfaces, and components.

## 1. Choose Style by Purpose

Never pick a style purely for novelty—match it to the product's content and user task:
- **News / Journalism / Publishing** → *Editorial / Newspaper Classic* or *Swiss Minimalist*
- **SaaS / Productivity / Analytics** → *Bento Grid*, *Clean Minimalist*, or *Dark High-Contrast Tech*
- **Creative Portfolio / Indie / Youth Brand** → *Neo-Brutalism* or *Maximalist Kinetic*
- **Media / Overlays / Spatial UI** → *Glassmorphism* (used selectively on floating panels)
- **Consumer / Playful / Hardware Controls** → *Soft UI / Tactile*

## 2. Translate Style Into Tokens

For the chosen style, define explicit tokens before building components:
1. **Surface & Border**: Background tone, card surface, border width/opacity, and shadow/blur style.
2. **Typography**: Display vs. body font pairing, weights, letter-spacing, and measure.
3. **Color & Accent**: Neutral ramp + 1 primary accent (and semantic states).
4. **Motion & Radius**: Corner radius scale and transition character (snappy vs. soft).

Consult [Style Catalog](./references/style-catalog.md) for the exact traits, CSS patterns, and pitfalls of each style.

## 3. Non-Negotiable Guardrails

Regardless of style:
- Maintain **WCAG AA contrast** (`>= 4.5:1` body text, `>= 3:1` UI/large text).
- Keep navigation, forms, and focus states (`:focus-visible`) unmistakably clear.
- Ensure `375px` mobile layouts remain readable and free of horizontal overflow.

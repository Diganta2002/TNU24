---
name: website-builder
description: >-
  End-to-end workflow for designing, building, and verifying production-quality
  websites (landing pages, news portals, web apps, portfolios, and dashboards).
  Use this skill whenever the user asks to create, build, redesign, or polish
  any website or frontend interface.
---

# Website Builder

Follow this workflow to build clean, responsive, accessible, and visually cohesive websites without generic boilerplate.

## 1. Clarify Scope & Stack

1. Identify the site's **purpose, target audience, and primary action** (read, subscribe, sign up, buy, explore).
2. Match the stack to the project:
   - Use **semantic HTML + modern CSS + vanilla JS** for static/editorial sites unless a framework is already present or requested.
   - Use the existing framework (`frontend/`, Next.js, Vite, React, etc.) when working inside an established workspace.
3. Never use placeholder "Lorem ipsum" copy—write realistic, domain-appropriate headlines, labels, and sample data.

## 2. Establish Design Tokens First

Before writing page markup or components, define a single source of truth for tokens (e.g., `:root` CSS variables or Tailwind theme):

- **Spacing**: Strict `4px` / `8px` scale (`4, 8, 12, 16, 24, 32, 48, 64px`). Keep inner padding smaller than outer gaps.
- **Color**:
  - One neutral surface/text ramp (warm stone, slate, or ink) with subtle `1px` borders.
  - One primary brand accent and at most one secondary/semantic accent.
  - Ensure WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text and UI controls).
  - Avoid purple-to-blue gradients, glowing shadows, and gradient text unless explicitly requested.
- **Typography**:
  - Pair at most two fonts (e.g., an editorial serif or geometric display font for headings + clean sans-serif for body).
  - Set comfortable measure (`60–75ch` for prose) and clear scale (`clamp()` for fluid headings).
- **Radius & Elevation**: Use consistent nested border radii (`inner = outer - padding`) and subtle, realistic shadows.

## 3. Build Structure & Components

1. **Semantic HTML5**: Use `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>` with a single `<h1>` per page.
2. **Mobile-First Responsive Layout**:
   - Design for `375px` mobile first, then adapt for tablet (`768px`) and desktop (`1280px+`) using CSS Grid and Flexbox.
   - Ensure zero horizontal overflow at any viewport width.
3. **Interactive & Edge States**:
   - Style `:hover`, `:focus-visible`, `:active`, and `:disabled` states for every interactive element.
   - Implement loading, empty, and error states for dynamic data and forms.
4. **Media & Assets**:
   - Provide descriptive `alt` text on all meaningful images (`alt=""` for decorative ones).
   - Set explicit `width`/`height` or `aspect-ratio` to prevent layout shift (CLS).

## 4. SEO, Metadata & Performance

- Include `<title>`, `<meta name="description">`, Open Graph tags, and a favicon.
- Keep CSS/JS lean; defer non-critical scripts and lazy-load below-the-fold images (`loading="lazy"`).

## 5. Verify Before Finishing

Do not declare a website complete without empirical verification:

1. **Build / Lint**: Run the project's build or typecheck command if applicable and confirm zero errors.
2. **Browser Inspection**: Open the rendered site in a browser (via the browser subagent) and verify:
   - Desktop (`1280px+`) and mobile (`375px`) layouts have no overlapping text, broken images, or horizontal scroll.
   - Navigation, forms, filters, and interactive controls work as expected.
   - Console has zero uncaught errors.
3. Review the full [Quality Checklist](./references/quality-checklist.md) before final handoff.

# Website Quality Checklist

Use this checklist to audit any website before presenting it as complete.

## Layout & Responsiveness
- [ ] Zero horizontal overflow at `375px`, `768px`, `1024px`, and `1440px`.
- [ ] Navigation collapses or adapts cleanly on mobile (accessible menu toggle with `aria-expanded`).
- [ ] Consistent alignment and rhythm across sections (no orphaned cards or uneven grid gaps).

## Visual Craft
- [ ] Clear typographic hierarchy (distinct `h1` → `h2` → `h3` → body sizes).
- [ ] Line length constrained (`60–75ch`) for readable paragraphs.
- [ ] Single cohesive color palette with `>= 4.5:1` text contrast.
- [ ] Consistent icon style and stroke weight; no raw emojis used as UI icons.

## Accessibility (a11y)
- [ ] Full keyboard navigation works (`Tab`, `Shift+Tab`, `Enter`, `Escape` for modals/drawers).
- [ ] Visible `:focus-visible` ring on all links, buttons, and inputs.
- [ ] Every form input has an associated `<label>` (or `aria-label`).
- [ ] All images have appropriate `alt` attributes.

## Functionality & Resilience
- [ ] All internal links, tabs, filters, and forms function without console errors.
- [ ] Empty, loading, and error states are handled gracefully.
- [ ] External links open safely (`rel="noopener noreferrer"` when using `target="_blank"`).

## SEO & Metadata
- [ ] Unique `<title>` and `<meta name="description">` per page.
- [ ] Valid `<html lang="...">` and viewport meta tag.
- [ ] Semantic heading order without skipped levels.

# SMAN 34 Jakarta — UI Component Library v1.0

Status: Draft implementation baseline  
Visual baseline: Colorful Tech, Light Mode + Dark Mode  
Scope: reusable frontend primitives only. Backend remains paused.

## Design tokens
- Brand: Electric Blue #2563EB, Violet #7C3AED, Cyan #06B6D4.
- Accents: Coral #F97373, Mint #10B981, Amber #F59E0B.
- Light canvas: #F7F9FC; surface: #FFFFFF; ink: #172033.
- Dark canvas: #0B1220; surface: #111C2E; primary text: #E5EAF3.
- Typography: Plus Jakarta Sans.
- Spacing: 4px base rhythm.
- Radius: 10–12px controls; 16–20px cards.
- Motion: 150–250ms; honor reduced-motion preferences.

## Components
| Component | Purpose | Variants |
|---|---|---|
| Button | Primary and secondary actions | primary, secondary, ghost, danger; sm/md/lg |
| Card | Content and dashboard surfaces | none/sm/md/lg padding; interactive |
| Badge | Status and category labels | blue, violet, cyan, green, amber, rose, neutral |
| SectionHeading | Consistent section title | eyebrow, title, description, action |
| IconTile | Consistent colorful icon surface | blue, violet, cyan, green, amber, rose |
| ThemeToggle | User-selectable theme | existing shared component |

## Responsive rules
- Mobile baseline: 360–430px; minimum interactive target 40px.
- Tablet: 768px; use two-column layouts where content permits.
- Desktop: 1024px+; retain spacious content grid.
- Convert dense table rows to stacked cards on mobile.
- Avoid horizontal page overflow and respect device safe-area insets.

## Theme rules
- Preserve brand accents in both themes.
- Use semantic surfaces and text contrast; do not use color alone to communicate status.
- Theme choice remains controlled by the shared ThemeToggle.

## Acceptance checklist
- [ ] TypeScript check passes.
- [ ] Production Vite build passes.
- [ ] Keyboard focus visible.
- [ ] Buttons have accessible names.
- [ ] Light and dark surfaces remain legible.
- [ ] Mobile tested at 360, 390, and 430px.
- [ ] Tablet and desktop tested at 768 and 1440px.

This library is an implementation draft until CI and browser QA pass.

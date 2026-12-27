# UI/UX Baseline — Colorful Tech

Status: **Locked visual baseline**  
Version: 1.0  
Scope: Public homepage and admin dashboard preview, desktop and mobile.

## Visual direction
Modern, colorful, technology-oriented school platform. Use a bright neutral canvas, vivid accents, rounded surfaces, restrained gradients, and clear information hierarchy.

## Color tokens
- Electric Blue: #2563EB — primary actions and active navigation
- Violet: #7C3AED — secondary digital features
- Cyan: #06B6D4 — informational accents
- Coral: #F97373 — attention accents
- Mint: #10B981 — positive status
- Amber: #F59E0B — warning and highlights
- Ink: #172033 — primary text
- Canvas: #F7F9FC — application background
- White: #FFFFFF — cards and surfaces

## Typography and shape
- Font: Plus Jakarta Sans
- Headings: bold / extra-bold
- Body: regular, comfortable line-height
- Cards: 16–24px radius
- Controls: 10–16px radius
- Spacing: 4px base scale
- Icons: lucide-react

## Responsive behavior
- Mobile: 360–430px; purpose-built compact layout, bottom navigation, two-column quick access, stacked cards.
- Tablet: 768px and above; adaptive grids.
- Desktop: 1024px and above; horizontal public navigation and persistent admin sidebar.
- Admin mobile: drawer navigation, KPI cards in two columns, stacked chart/workflow, bottom tab navigation.

## Implemented preview routes
- `/` — public homepage
- `/admin-preview` — admin dashboard visual preview

## Content and data integrity
All statistics and activity states in the admin preview are placeholders. Do not present illustrative figures as official school data. Photos currently reference generic educational imagery and must be replaced with approved school photography before production.

## Explicit non-goals of this UI pass
- No backend modules or database migrations.
- No authentication or authorization implementation.
- No real student/teacher/parent records.
- No live analytics, CMS workflow, or calendar data integration.
- Preview links are not operational services.

## Acceptance checklist
- [ ] Review at 360px, 390px, 430px, 768px, 1024px, and 1440px.
- [ ] Verify keyboard focus and accessible labels.
- [ ] Verify mobile menu and navigation behavior.
- [ ] Run TypeScript and production build.
- [ ] Replace placeholder photos and content with approved material.
- [ ] Conduct school stakeholder visual review before production release.

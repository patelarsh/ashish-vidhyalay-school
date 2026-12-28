# SCHOOL OS: UI/UX Guidelines

| Field | Value |
| --- | --- |
| Shared Package | `packages/design-system` (Web CSS tokens + Flutter `ThemeData` tokens) |
| Last Updated | 2026-12-26 |

> **Direction Note**: Final school brand colors, logo artwork, and typography licensing must be confirmed in [MISSING_REQUIREMENTS.md](./MISSING_REQUIREMENTS.md) before UI coding begins. This document establishes structural UX standards and usability guardrails across all web and mobile apps.

---

## 1. Core UX Principles

1. **Clarity Under Daily Pressure**: Teachers marking 40 students in 2 minutes, accountants reconciling fees, and parents checking a bus arrival need high scannability, predictable navigation, and zero clutter.
2. **Explicit Separation of Financial Contexts**: **School Fees** and **Transport Fees** must never look identical or blur together in a single confusing balance. Use distinct section labels, tab headers, receipt prefixes (`SCH-` vs `TRN-`), and visual tags.
3. **Zero Ambiguity in Multi-Child Switching**: In the combined Parent + Student app, the active child's name, photo/initials, and class-section must stay visible at the top of child-scoped screens. Switching children must immediately refresh displayed data and show a brief transition indicator so parents never pay fees or submit leave for the wrong child.
4. **Honest Data Only**: Never ship placeholder statistics, fake testimonials, or invented compliance badges in UI copy. Empty screens must show helpful next-step actions rather than fabricated demo numbers.

---

## 2. Design System Foundations (`packages/design-system`)

- **Color Architecture**: Limit active palette to 2 core brand colors + 1 accent color per school tenant, plus semantic status tokens (`success`, `warning`, `danger`, `info`) and neutral surfaces.
- **Typography**: Pair one readable UI sans-serif (supporting tabular numerals `tabular-nums` for fee amounts, roll numbers, and timestamps) with clear hierarchy (Page Title, Section Heading, Card Title, Body, Label/Caption).
- **Spacing & Grid**: 4px base unit (`4, 8, 12, 16, 24, 32, 48, 64`). Consistent horizontal padding across mobile (`16px`) and web containers (`24px` to `32px`).
- **Border Radius & Elevation**: Define a deliberate radius scale (inputs/buttons moderate radius, drawers/cards slightly larger, full pills reserved strictly for status chips and avatars). Use elevation sparingly for sticky headers, modals, and floating bottom bars.
- **Theming**: Public website and Admin dashboard should define light-mode tokens first; if a dark mode toggle is shipped, both modes must pass full contrast verification before release.

---

## 3. Platform & Responsive Rules

| Platform | Target Viewport / Density | Navigation Pattern |
| --- | --- | --- |
| Public Website (`apps/website`) | 320px to 1920px+ | Top header + collapsible mobile drawer; sticky quick action for Admissions on mobile |
| Admin Dashboard (`apps/admin`) | 360px to 1920px+ (desktop-optimized, mobile-usable) | Collapsible left sidebar (drawer on `<1024px`), top bar with academic year selector & search; tables scroll horizontally inside their container or stack into cards on small screens |
| Teacher App (`apps/teacher-app`) | Android & iOS phones (tablets supported) | Bottom navigation (4 to 5 core tabs: Today, Classes, Homework, Messages, Profile) |
| Family App (`apps/family-app`) | Android & iOS phones (tablets supported) | Bottom navigation (Home, Academics, Fees, Transport, More/AI) + persistent top Child Switcher for Parents |

**Hard Rule**: Zero Electron or desktop app wrappers. Web dashboards must function cleanly in modern mobile and desktop browsers.

---

## 4. Accessibility & Interaction Standards

- **Contrast**: Minimum WCAG 2.1 AA (`4.5:1` for normal text, `3:1` for large text `18px+`). Never rely on color alone to convey attendance or payment status (pair color with icon and text label).
- **Touch Targets**: Minimum `44 x 44 px` (or `48 x 48 dp` on Android) for every button, attendance toggle, child switcher chip, and bottom nav item.
- **Keyboard Navigation (Web)**: Full `Tab` / `Shift+Tab` support, logical focus order, visible focus rings, `Escape` to close modals/drawers, semantic HTML (`button`, `a`, `label`, `table`).
- **Screen Readers**: Proper `aria-label` on icon-only buttons, semantic headings (`h1` to `h3` without skipping levels), meaningful `alt` text on images.
- **Motion**: Respect `prefers-reduced-motion: reduce`; keep transitions functional (state feedback, sheet entry) rather than decorative.

---

## 5. Mandatory UI States

Every data-driven screen across web and Flutter must explicitly implement:

1. **Loading State**: Lightweight skeleton or progress indicator preserving layout dimensions (no jarring layout shifts).
2. **Empty State**: Clear plain-language message explaining why no records appear plus the primary action (e.g., "No transport invoices generated for this term yet").
3. **Error State**: Actionable error message with a Retry button and, for critical failures, a reference code / `requestId`.
4. **Offline State (Mobile)**: Clear subtle banner indicating cached data and pending sync queue count (especially for Teacher attendance marking).
5. **Confirmation State**: Destructive or financial actions (publish report cards, record refund, deactivate student) require explicit confirmation with impact summary.

---

## 6. Copywriting & Microcopy Rules

- Write direct, human labels specific to school operations (e.g., "Pay Transport Fee", "Publish Term 1 Report Cards", "Mark Absent"). Avoid vague buzzwords.
- Avoid em dashes in UI copy; use commas, colons, or short sentences instead.
- Show currency symbol, exact decimal/rounding format, and fee period clearly on every payment button and receipt preview.

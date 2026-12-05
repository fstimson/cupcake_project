# Project memory

## Product intent & audience

- Site sells raw datasets — retail (mass merchant) sales and payroll data — for buyer evaluation (samples and field lists), not analytics services or dashboards.
- Homepage is only a gateway; all dataset details live on the Data page.

## Brand personality & voice

- Clear, purchase-oriented copy; avoid redundant CTAs, repeated headings, and filler intro lines.
- Polished, production-worthy, non-generic feel per `.bolt/prompt`.

## Visual design & UX direction

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react for icons (including logos); avoid adding other UI/icon packages.
- Verify lucide icon availability in the installed version (some names unavailable, e.g. briefcase used as fallback).
- Data page: plain black "Data" heading nearly flush under the nav (~one letter's gap), one opening description line, then the two dataset cards immediately beneath — no hero, taglines, or intro strips.
- Dataset cards: two side-by-side cards ("Mass Merchant Retail Sales" and "Payroll Dataset") must be identical in size — equal column widths, equal heights, matching header heights, padding, and internal spacing.
- Card headers are dark blue, same blue for both cards (user explicitly wants blue here; supersedes earlier all-neutral palette for the Data page). Rest of site remains neutral black/white/gray.
- One-action-per-item pattern: retail = direct sample download; payroll = direct link to its field information.
- Retail field link uses a normal page anchor rather than a site-navigation link type.
- Homepage Data block: stacked, centered lines — bold black "Data" heading, subtitle ("Retail and payroll databases"), simple click-to-view link; no colored styling or icon tiles on homepage.

## Decisions, constraints & rationale

- User progressively strips decorative/intro copy and extra spacing from the Data page; content stays lean and positioned high, with dataset sections carrying the information.
- Homepage layout is liked overall; only its Data section was changed.
- Homepage is intro + one link; details live only on the Data page; no "request access"/"view datasets" prompts — access granted by default; contact only for questions.
- Card equality matters to the user: the retail dataset is larger than payroll, so uniform sizing/spacing prevents visual imbalance.

## Open questions & assumptions

- Contact page holds email, phone, New York address, business hours, and a form (name, email, company, subject, message); user reviewing fit.
- Contact form shows a confirmation but is not wired to a real inbox.
- Payroll Excel workbook still missing — no invented headers; embed its direct download/field link once provided.
- Pricing details not yet specified.
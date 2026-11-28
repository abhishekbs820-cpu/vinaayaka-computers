# Project memory

## Product intent & audience

- Bespoke, agency-grade website for **Vinaayaka Computers** — likely a computer sales/service/repair business.
- Target audience: local customers seeking computer services, repairs, or products.
- Key sections: sticky glassmorphic navbar, asymmetric hero with interactive service estimator, bento-grid services layout, customer reviews, and location details.

## Brand personality & voice

- Professional yet approachable; agency-grade quality, not generic/cookie-cutter.
- Design-forward with premium feel.

## Visual design & UX direction

- **Aesthetic:** Modern, bespoke; glassmorphism in navbar.
- **Layout patterns:**
  - Sticky glassmorphic navbar.
  - Asymmetric hero containing an interactive service estimator.
  - Bento-grid for services section.
  - Reviews and location sections included.
- **Tech stack constraints (inferred from project setup):** Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias for `src/`.
- Prefer production-grade polish, fully featured pages.

## Decisions, constraints & rationale

- Framework chosen: `vite-react`.
- Global authoritative instructions live in `.bolt/prompt` (beautiful non-cookie-cutter designs; JSX + Tailwind; Lucide React; `@/` import alias; avoid extra UI packages unless necessary).
- User was asked to clarify what to update about the location — awaiting specifics (address, hours, coordinates, etc.).

## Open questions & assumptions

- Location update details not yet provided — unknown whether address, hours, map coordinates, or other fields need changing.
- Assumed business type (computer sales/service) inferred from name; not yet confirmed.
- Current location content (address, hours, map embed) not yet documented; needs to be captured once known.
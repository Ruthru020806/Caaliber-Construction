# Project memory

## Product intent & audience

- Single-page marketing site for **Caaliber Construction**, a privately owned construction services company (est. 2005) based in Madurai, Tamil Nadu.
- Official positioning: completed numerous state-of-the-art housing projects at affordable pricing; built complex RMC plants across Tamil Nadu and Karnataka.
- Audience: prospective clients in Tamil Nadu & Karnataka seeking housing and RMC plant construction.
- Official site (caaliberconstruction.com) is the content source of truth; benchmark quality is premium/award-winning while staying accurate and non-fabricated.

## Brand personality & voice

- Professional, trustworthy, engineering-excellence driven; confident corporate tone.
- Copy must only state verified facts — no invented statistics, awards, dates, or client names.

## Visual design & UX direction

- Palette: premium blue-and-white branding (per existing site); glassmorphism CTA; blue overlay on hero imagery.
- Layout: long-scroll single page — Hero, About, Services, Why Choose Us, Projects, Team, Timeline, Testimonials, CTA, Contact, Map, Footer.
- Components: interactive filterable project gallery + lightbox, team profile cards, auto-rotating testimonial slider, split contact section with enquiry form, scrolling services marquee, embedded Google Map (Madurai).
- Motion (Framer Motion): parallax hero, fade/slide/stagger reveals, animated stat counters, shine-sweep service cards, hover interactions; prefers-reduced-motion aware.
- UX extras: scroll progress bar, floating WhatsApp button, sticky mobile call bar, back-to-top, blur-up lazy image loading, responsive navbar with mobile menu.

## Decisions, constraints & rationale

- Stack: Vite + React (TypeScript), Tailwind CSS, Framer Motion, lucide-react; `@/` path alias (per `.bolt/prompt`).
- **Refine-in-place mandate**: preserve existing structure, design direction, components, and working functionality; no unnecessary rewrites.
- Content accuracy rules: exactly six official services (Plan and Estimate, Landscape Design, Interior and Exterior Design, Turnkey Housing Projects, Structural Design & Architecture, Plan Approval) — no invented services.
- Six official portfolio projects with original photos replaced placeholders; no fabricated dates, budgets, clients, or descriptions.
- Team: retain all eight entries with supplied roles (Senthil Kumar, Ramesh Kumar, Sasi Kumar, Richard, Alagu Dharmaraja, Vijay, Arun, 100+ Tradesmen); no invented qualifications.
- Testimonials: only the two published testimonials from the official site; no fictional reviews/ratings.
- Contact verified: 12-51 Nethaji Main Road, New Vilangudi, Madurai – 625018; +91-9843973537; enquiry@caaliberconstruction.com (senthilkumar@… only if appropriate); Mon–Fri 9–5, Sat/Sun 10–2; 24/7 support.
- Existing company logo preserved; official logo added.
- SEO metadata updated to match official company description; lint, type check, and production build all pass.

## Open questions & assumptions

- senthilkumar@caaliberconstruction.com inclusion decided case-by-case ("only if appropriate").
- Timeline milestones (2005–2025) may contain earlier placeholder details — verify against official site if accuracy concerns arise.
- Stat counters originally showed invented figures — confirm remaining on-site statistics are officially verifiable.
# Landing page patterns

## Goal
A conversion-focused landing page an agent can adapt in one pass: the section order that answers a visitor's questions in sequence (what is it, who uses it, what does it do, how do I start, what does it cost, can I trust it, what if), with one primary action repeated, real HTML text, and checks for structure and mobile layout.

## Steps
1. Copy `code/` and rewrite the copy top to bottom. Hero: outcome-first headline (<= 8 words), one-sentence how, primary + secondary CTA, risk reducer line (free tier, no card).
2. Product shot: replace the CSS mock with a real screenshot (`<img width height alt>` or `<picture>` with AVIF/WebP), never a stock illustration.
3. Proof: logos only of real customers (or remove the strip); quotes with role + company type if names are not cleared.
4. Features: 6 items max, each a benefit headline + one line. How it works: 3 steps.
5. Pricing: 3 plans, middle one featured; prices in `data-monthly` / `data-yearly`; toggle buttons use `aria-pressed`.
6. FAQ: `<details>/<summary>` (works without JS, accessible). Answer objections from sales calls.
7. Repeat the primary CTA in the hero, featured plan and final band; nothing else competes in color.
8. Set title, meta description, og tags; one `h1`; headings never skip a level. Run the outcome checks.

## Edge cases
- No pricing yet: replace the section with a "Talk to us" card; do not show fake prices.
- Very long plan feature lists: cap at 5 bullets and link to a comparison page.
- Sticky nav + anchor links: add `scroll-padding-top` if the nav is taller than 60 px.
- Right-to-left languages: use logical properties when porting (margin-inline, padding-inline).

## Don'ts
- No fake numbers, fake logos or invented testimonials in production copy.
- No more than one primary CTA style per screen.
- No auto-playing carousels for testimonials.
- Do not copy layout or copy from the ln-dev7 or Internal Gallery references.

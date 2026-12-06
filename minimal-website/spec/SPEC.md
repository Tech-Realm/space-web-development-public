# Minimal website

## Goal
A one-page site that feels designed with almost nothing: one typeface (system stack), one accent color, generous whitespace, strict alignment. Loads instantly, reads well on a phone, and gets the visitor to the contact line.

## Steps
1. Copy `code/` and replace the copy: one statement headline (12-18 words, `max-width: 18ch`), 3 meta facts, 3-6 work items, an about paragraph with 3 facts, a contact email.
2. Tune tokens in `:root`: `--bg`, `--fg`, `--muted`, `--line`, `--accent`, `--pad`, `--max`. Dark mode comes from `prefers-color-scheme`.
3. Keep the rhythm: section label (small caps) -> content -> 96-120 px gap; every section starts with a 1 px rule.
4. Work list rows are links: index, title, kind/year, arrow. Hover shifts the row 8 px and colors it with the accent. On phones the kind moves under the title.
5. Contact: big mailto link with `overflow-wrap: anywhere` (long emails must not overflow), plus a Copy email button with an aria-live status.
6. Set `<title>` and meta description; run the outcome checks.

## Edge cases
- Long names or emails at 390 px: fluid `clamp()` type and `overflow-wrap` prevent horizontal scroll.
- `color-mix()` on the sticky bar needs a modern browser; older ones fall back to a transparent bar (still readable).
- Clipboard API blocked (http, iframe): fallback message shows the address to copy by hand.

## Don'ts
- No more than one accent color and one typeface family.
- No carousels, parallax or entrance animations on a minimal site.
- Do not center everything; left-align on a grid.
- Do not copy text, layout code or images from the Internal Gallery mirrors.

# Evidence: landing-page-patterns

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check landing-page-patterns`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: landing-structure-and-layout
    description: 390px and 1280px; all sections present, one h1, no skipped heading levels, meta/og tags, pricing toggle, FAQ opens, plans stack on phones, no console errors, no horizontal scroll
    run: python3 _shared/tools/check_page.py code --expect ".hero h1" --steps outcome/fixtures/steps.json
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 180
rubric:
  - A first-time visitor can say what the product does and what it costs within 10 seconds.
  - The primary CTA appears in the hero, the featured plan and the final band, and nowhere competes with it.
  - Every number and quote on the page is real and sourced.
```

## Version 1.0.0: 9 of 9 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:17:42 | static-local | default | darwin-a8f040c2 | PASS | 5.13 |
| 2026-12-04T10:29:57 | static-local | default | darwin-a8f040c2 | PASS | 5.61 |
| 2026-12-04T10:35:39 | static-local | default | darwin-a8f040c2 | PASS | 6.17 |
| 2026-12-04T18:03:45 | static-local | default | darwin-a8f040c2 | PASS | 11.21 |
| 2026-12-04T18:03:59 | static-local | default | darwin-a8f040c2 | PASS | 14.0 |
| 2026-12-04T18:04:06 | static-local | default | darwin-a8f040c2 | PASS | 6.97 |
| 2026-12-04T18:14:33 | static-local | default | darwin-a8f040c2 | PASS | 16.78 |
| 2026-12-04T18:14:46 | static-local | default | darwin-a8f040c2 | PASS | 11.13 |
| 2026-12-04T18:14:58 | static-local | default | darwin-a8f040c2 | PASS | 12.09 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


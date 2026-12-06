# Evidence: footer

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check footer`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: footer-renders-and-form-validates
    description: 390px and 1280px (+ reduced motion); no horizontal scroll, no console errors, newsletter error/success states, responsive columns, back to top
    run: python3 _shared/tools/check_page.py code --expect ".site-footer" --steps outcome/fixtures/steps.json --reduced-motion
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 180
rubric:
  - Footer text keeps 4.5:1 contrast on the footer background.
  - The newsletter form posts only to our own endpoint; no third-party key in the page source.
```

## Version 1.0.0: 7 of 7 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:17:24 | static-local | default | darwin-a8f040c2 | PASS | 16.07 |
| 2026-12-04T10:30:03 | static-local | default | darwin-a8f040c2 | PASS | 18.4 |
| 2026-12-04T10:35:32 | static-local | default | darwin-a8f040c2 | PASS | 18.13 |
| 2026-12-04T18:03:59 | static-local | default | darwin-a8f040c2 | PASS | 30.29 |
| 2026-12-04T18:14:36 | static-local | default | darwin-a8f040c2 | PASS | 22.75 |
| 2026-12-04T18:15:00 | static-local | default | darwin-a8f040c2 | PASS | 23.53 |
| 2026-12-04T18:15:23 | static-local | default | darwin-a8f040c2 | PASS | 23.08 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


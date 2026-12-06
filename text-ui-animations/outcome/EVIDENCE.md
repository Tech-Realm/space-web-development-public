# Evidence: text-ui-animations

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check text-ui-animations`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: animations-run-and-resolve
    description: 390px and 1280px (+ reduced motion); split reveal, accessible labels, scramble resolves, counter exact, marquee duplicated/animated (static under reduced motion), no console errors, no horizontal scroll
    run: python3 _shared/tools/check_page.py code --expect "h1" --steps outcome/fixtures/steps.json --reduced-motion
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 240
rubric:
  - No effect delays reading the hero headline by more than 1 s.
  - Under reduced motion every element shows its final state immediately.
```

## Version 1.0.0: 6 of 6 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:18:41 | static-local | default | darwin-a8f040c2 | PASS | 27.98 |
| 2026-12-04T10:30:34 | static-local | default | darwin-a8f040c2 | PASS | 27.92 |
| 2026-12-04T10:36:17 | static-local | default | darwin-a8f040c2 | PASS | 30.12 |
| 2026-12-04T18:15:39 | static-local | default | darwin-a8f040c2 | PASS | 29.31 |
| 2026-12-04T18:16:09 | static-local | default | darwin-a8f040c2 | PASS | 29.67 |
| 2026-12-04T18:16:38 | static-local | default | darwin-a8f040c2 | PASS | 29.52 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


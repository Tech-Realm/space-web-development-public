# Evidence: 3d-website

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check 3d-website`.

## Checks

```yaml
# Run with the pack folder as the working directory. Needs network (three.js from cdn.jsdelivr.net).
checks:
  - name: scene-renders-and-degrades
    description: 390px and 1280px (+ reduced motion); scene ready or CSS fallback, frames rendered, DPR capped, animates (static under reduced motion), no console errors, no horizontal scroll
    run: python3 _shared/tools/check_page.py code --expect "h1" --steps outcome/fixtures/steps.json --reduced-motion --wait-ms 1500
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 300
    network: true
rubric:
  - First contentful paint shows the headline before the 3D scene is ready.
  - Total JS (three + scene) under 200 KB gzip; model under 2 MB.
```

## Version 1.0.0: 7 of 7 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:17:08 | static-local | default | darwin-a8f040c2 | PASS | 19.59 |
| 2026-12-04T10:30:07 | static-local | default | darwin-a8f040c2 | PASS | 21.68 |
| 2026-12-04T10:35:37 | static-local | default | darwin-a8f040c2 | PASS | 22.85 |
| 2026-12-04T18:03:59 | static-local | default | darwin-a8f040c2 | PASS | 45.93 |
| 2026-12-04T18:20:03 | static-local | default | darwin-a8f040c2 | PASS | 24.7 |
| 2026-12-04T18:20:24 | static-local | default | darwin-a8f040c2 | PASS | 21.18 |
| 2026-12-04T18:20:47 | static-local | default | darwin-a8f040c2 | PASS | 22.8 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


# Evidence: motion-background

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check motion-background`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: backgrounds-render-and-pause
    description: 390px and 1280px (+ reduced motion); shader initialised and drew, DPR capped, video paused off-screen and playing on-screen, motion toggle, no console errors, no horizontal scroll
    run: python3 _shared/tools/check_page.py code --expect ".mb-content" --steps outcome/fixtures/steps.json --reduced-motion
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 240
rubric:
  - Text over each background keeps 4.5:1 contrast.
  - CPU stays idle when no background section is on screen (check the Performance panel).
```

## Version 1.0.0: 7 of 7 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:18:03 | static-local | default | darwin-a8f040c2 | PASS | 13.67 |
| 2026-12-04T10:30:13 | static-local | default | darwin-a8f040c2 | PASS | 13.93 |
| 2026-12-04T10:35:56 | static-local | default | darwin-a8f040c2 | PASS | 19.06 |
| 2026-12-04T18:04:14 | static-local | default | darwin-a8f040c2 | PASS | 20.71 |
| 2026-12-04T18:14:49 | static-local | default | darwin-a8f040c2 | PASS | 23.55 |
| 2026-12-04T18:15:09 | static-local | default | darwin-a8f040c2 | PASS | 19.61 |
| 2026-12-04T18:15:28 | static-local | default | darwin-a8f040c2 | PASS | 18.57 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


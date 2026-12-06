# Evidence: hero-section

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check hero-section`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: hero-renders-plays-and-pauses
    description: 390px and 1280px (+ reduced motion); fills first viewport, headline fits, video plays (not under reduced motion), pause control, no console errors, no horizontal scroll
    run: python3 _shared/tools/check_page.py code --expect ".hero" --steps outcome/fixtures/steps.json --reduced-motion --wait-ms 600
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 180
  - name: media-budget
    description: hero media stays small (each file under 4 MB)
    run: python3 -c "import os,sys; fs=[os.path.join('code/media',f) for f in os.listdir('code/media')]; big=[f for f in fs if os.path.getsize(f)>4*1024*1024]; print('big:',big); sys.exit(1 if big else 0)"
    expect_exit: 0
rubric:
  - Headline contrast >= 4.5:1 against the brightest video frame under the scrim.
  - LCP element is the poster or the headline, under 2.5 s on a mid phone.
```

## Version 1.0.0: 9 of 9 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:17:37 | static-local | default | darwin-a8f040c2 | PASS | 12.08 |
| 2026-12-04T10:29:59 | static-local | default | darwin-a8f040c2 | PASS | 13.8 |
| 2026-12-04T10:35:37 | static-local | default | darwin-a8f040c2 | PASS | 13.79 |
| 2026-12-04T18:03:47 | static-local | default | darwin-a8f040c2 | PASS | 17.91 |
| 2026-12-04T18:04:01 | static-local | default | darwin-a8f040c2 | PASS | 14.59 |
| 2026-12-04T18:04:15 | static-local | default | darwin-a8f040c2 | PASS | 13.44 |
| 2026-12-04T18:14:37 | static-local | default | darwin-a8f040c2 | PASS | 20.76 |
| 2026-12-04T18:14:56 | static-local | default | darwin-a8f040c2 | PASS | 19.01 |
| 2026-12-04T18:15:16 | static-local | default | darwin-a8f040c2 | PASS | 19.78 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


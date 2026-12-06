# Evidence: minimal-website

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check minimal-website`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: minimal-site-renders
    description: 390px and 1280px (+ reduced motion); no horizontal scroll, no console errors, work list present, title/meta set, single column on phones, copy email feedback
    run: python3 _shared/tools/check_page.py code --expect "h1" --steps outcome/fixtures/steps.json --reduced-motion
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 180
  - name: no-external-requests
    description: page uses no webfonts, CDNs or trackers
    run: python3 -c "import re,sys; t=open('code/index.html').read()+open('code/style.css').read(); ext=re.findall(r'(?:src|href)=[\"\x27](https?://[^\"\x27]+)', t)+re.findall(r'url\((https?://[^)]+)\)', t); print(ext); sys.exit(1 if ext else 0)"
    expect_exit: 0
rubric:
  - Headline, labels and body keep 4.5:1 contrast in light and dark mode.
  - Everything aligns to one left edge and one max width.
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:17:50 | static-local | default | darwin-a8f040c2 | PASS | 7.66 |
| 2026-12-04T10:30:06 | static-local | default | darwin-a8f040c2 | PASS | 8.88 |
| 2026-12-04T10:35:47 | static-local | default | darwin-a8f040c2 | PASS | 9.97 |
| 2026-12-04T18:03:59 | static-local | default | darwin-a8f040c2 | PASS | 11.37 |
| 2026-12-04T18:04:14 | static-local | default | darwin-a8f040c2 | PASS | 14.86 |
| 2026-12-04T18:14:36 | static-local | default | darwin-a8f040c2 | PASS | 18.27 |
| 2026-12-04T18:14:53 | static-local | default | darwin-a8f040c2 | PASS | 16.08 |
| 2026-12-04T18:15:09 | static-local | default | darwin-a8f040c2 | PASS | 16.41 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


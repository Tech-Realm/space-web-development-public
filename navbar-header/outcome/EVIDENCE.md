# Evidence: navbar-header

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check navbar-header`.

## Checks

```yaml
# Run with the pack folder as the working directory. Needs: pip install playwright && python3 -m playwright install chromium
checks:
  - name: renders-mobile-desktop-and-drawer-works
    description: 390px and 1280px, normal and reduced motion; no horizontal scroll, no console errors, drawer opens/closes, header solid after scroll
    run: python3 _shared/tools/check_page.py code --expect "header .brand" --steps outcome/fixtures/steps.json --reduced-motion
    expect_exit: 0
    expect_regex: "RESULT OK"
    timeout: 180
rubric:
  - Header text keeps 4.5:1 contrast in both the top and the scrolled state.
  - Tab order is brand, links, actions; the drawer traps nothing and Esc closes it.
  - Only one menu button and one primary CTA are visible at any width.
```

## Version 1.0.0: 6 of 6 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:18:13 | static-local | default | darwin-a8f040c2 | PASS | 9.93 |
| 2026-12-04T10:30:14 | static-local | default | darwin-a8f040c2 | PASS | 10.11 |
| 2026-12-04T10:35:55 | static-local | default | darwin-a8f040c2 | PASS | 15.75 |
| 2026-12-04T18:15:15 | static-local | default | darwin-a8f040c2 | PASS | 16.43 |
| 2026-12-04T18:15:29 | static-local | default | darwin-a8f040c2 | PASS | 13.65 |
| 2026-12-04T18:15:40 | static-local | default | darwin-a8f040c2 | PASS | 10.94 |

## Inputs (fixtures)

- `outcome/fixtures/steps.json`


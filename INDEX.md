<!-- lp:generated:start -->
# Web development (public packs): pack index

Space `web-development-public` · category build · visibility public-approved · owner waleed

## build

### 3d-website 1.0.0

Three.js scene fixed behind normal HTML content with a scroll-driven camera tour (one stop per section), pointer parallax, capped pixel ratio, pause when hidden, static frame under reduced motion and a CSS fallback without WebGL. No build step (import map + CDN).

Goal: A marketing site where a real-time 3D object carries the story: as the visitor scrolls, the camera moves between stops that match each section. Text stays real HTML (SEO, accessibility), the page stays fast on phones, and nothing breaks without WebGL.

- path: `3d-website/`
- keys: none
- tools: python3, playwright-python, chromium, network (jsdelivr CDN for three@0.170.0)
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 7/7

### footer 1.0.0

Site footer with brand blurb, validated newsletter form (no key in the browser), three link columns that become two on phones, outline wordmark, legal row and smooth back-to-top. Plain HTML/CSS/JS.

Goal: A footer that closes every page: brand and one-line promise, a newsletter signup that validates and reports its state, grouped links, legal links and a way back to the top. It must read well at 390 px and never cause horizontal scroll (the big wordmark is the usual culprit).

- path: `footer/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 7/7

### hero-section 1.0.0

Full-viewport hero with a looping background video (manual loop with 0.5 s fade so the seam never shows), poster fallback, scrim for contrast, glass nav, display headline and CTA pair. Pauses off-screen, honours reduced motion and Save-Data, has a pause control.

Goal: The first screen of a landing page: one clear promise, one primary action, and motion that adds mood without hurting load time, readability or accessibility. Passes on a 390 px phone and on desktop, with and without reduced motion.

- path: `hero-section/`
- keys: none
- tools: python3, playwright-python, chromium, ffmpeg (optional, to encode your own loop)
- tested with: claude-opus-5-5
- checks: L2 test-verified · 2/2 via static-local · reliability 9/9

### landing-page-patterns 1.0.0

Complete SaaS landing page in plain HTML/CSS/JS with the proven section order (nav, hero + product shot, logos, features, how it works, pricing with monthly/yearly toggle, testimonials, FAQ, CTA band, footer), SEO meta and structural checks.

Goal: A conversion-focused landing page an agent can adapt in one pass: the section order that answers a visitor's questions in sequence (what is it, who uses it, what does it do, how do I start, what does it cost, can I trust it, what if), with one primary action repeated, real HTML text, and checks for 

- path: `landing-page-patterns/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 9/9

### minimal-website 1.0.0

Editorial one-page site (portfolio, studio or solo product) in plain HTML/CSS: sticky translucent bar, display statement, numbered work list, about with facts, big contact link with copy-to-clipboard, automatic dark mode. No framework, no webfont.

Goal: A one-page site that feels designed with almost nothing: one typeface (system stack), one accent color, generous whitespace, strict alignment. Loads instantly, reads well on a phone, and gets the visitor to the contact line.

- path: `minimal-website/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 2/2 via static-local · reliability 8/8

### motion-background 1.0.0

Three drop-in motion backgrounds behind real content (CSS gradient mesh, WebGL fbm-noise shader with fallback and capped DPR, seamless video loop) that pause off-screen and in hidden tabs, stop under reduced motion and share one Pause motion control.

Goal: Give a section mood with motion that costs little: no layout jank, no battery drain off-screen, readable text on top, and an off switch. Pick the cheapest variant that achieves the look.

- path: `motion-background/`
- keys: none
- tools: python3, playwright-python, chromium, ffmpeg (optional)
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 7/7

### navbar-header 1.0.0

Sticky site header that turns solid with a blur on scroll, hides on scroll down and returns on scroll up, plus an accessible mobile drawer (aria-expanded, Esc to close, focus moves in). Plain HTML/CSS/JS.

Goal: A header that works on every page of a marketing site: readable over a hero image or video, solid once the user scrolls, out of the way while reading, and fully usable on a 390 px phone with a keyboard or screen reader.

- path: `navbar-header/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 6/6

### text-ui-animations 1.0.0

Dependency-free text and UI animation kit driven by data attributes: split-word reveal on scroll, typewriter, scramble, seamless marquee, eased counters, magnetic button, draw-in underline. Accessible labels kept, everything static under reduced motion.

Goal: Small, reusable motion that makes a page feel alive without a library: each effect is one data attribute, uses only transform/opacity (or text content), keeps the real text accessible, and turns off under `prefers-reduced-motion`.

- path: `text-ui-animations/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via static-local · reliability 6/6
<!-- lp:generated:end -->

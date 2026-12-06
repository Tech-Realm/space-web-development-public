# Source

Distilled from NovaMotion hero prompts (our originals, see `refs/refs.yaml`). aethera-hero specifies the custom loop:
"requestAnimationFrame to monitor currentTime and duration; fade in over 0.5s at the start, fade out over 0.5s before the end;
on ended set opacity 0, wait 100ms, reset currentTime = 0, play() again", plus gradient overlays over the video.
velorah-hero specifies a fullscreen looping video with glassmorphic navigation and a serif display headline.
Top-ranked hero items (interactive-discovery, immersive-ocean, aetheris-voyage-hero, vex-ventures-hero, retro-futurist)
informed type scale and CTA layout. The 573 HeroLine live-site heroes (private refs) were used only as visual reference.
The starter is a plain HTML/CSS/JS rewrite (the prompts target React + Tailwind) with accessibility added.

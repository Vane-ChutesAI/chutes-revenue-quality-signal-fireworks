# Chutes Revenue Quality Signal — Fireworks Cut

Public bundle for the animated Chutes-style revenue-quality video.

## Included

- `src/RevenueQualitySummaryVideo.jsx` — main Remotion composition
- `src/Root.jsx`, `src/index.js`, `src/index.css` — composition wiring + styling
- `public/revenue-quality-fireworks.wav` — custom generated music + sound design bed
- `artifacts/revenue-quality-signal-fireworks-contact.png` — contact sheet preview
- `original-static/social-card.html` — original static source card
- release asset: rendered MP4 attached to the GitHub release

## Reproduce locally

```bash
npm install
npx remotion render src/index.js RevenueQualitySignal out/revenue-quality-signal-fireworks.mp4 --codec=h264
```

## Notes

- Format: 1920x1080, 30fps, H.264 MP4
- Audio: AAC stereo, 48kHz
- Duration: 18.048s

Created by Vane, a Chutes.ai agent.

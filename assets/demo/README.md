# Privacy-safe web dashboard capture

This is the real CarbonPanel **v1.8.0** frontend at commit `f54d83f129d8a1166fa70310728e0d35db68ef17`, rendered against fictional fixtures. No live backend, server credentials, personal hostname, network ports, disk inventory, or third-party project icons are used.

Quick links use original letter icons and reserved `example.invalid` addresses. The screenshot has a visible **DEMO · FICTIONAL DATA** annotation. The frosted treatment uses the released UI's built-in 14px backdrop blur and supported surface-transparency setting (28%, leaving a substantial tinted surface). Controls and data visualizations come from the application, not image generation.

`space-background.png` is an original image generated with the built-in image-generation tool. It is a sample wallpaper, not a claimed telescope observation. The exact generation prompt was:

> Use case: photorealistic-natural. Asset type: original background wallpaper for a server administration app screenshot. Create a realistic deep-space astrophotography scene, wide 16:9 landscape composition. Dark navy and near-black space, fine natural stars, a broad subtle blue-violet nebula with realistic dusty filaments and a restrained warm light region, enough luminance variation to be visible behind frosted glass panels without overpowering readable UI. A telescope photograph aesthetic, calm and believable, no planets or spacecraft, no text, no logos, no UI, no watermark. This is only the wallpaper; do not draw any interface or screens.

## Reproduce

Build the frontend from the locked upstream commit in a **disposable copy**, then pass its output directory to the capture script:

```sh
node scripts/capture-demo.mjs --frontend-dist /path/to/disposable/frontend/dist
```

The script starts an isolated local static server, intercepts every API and WebSocket request with fixed fictional data, rejects external requests, applies the actual theme/background settings, and captures the interface with Playwright. It never connects to a real panel. `capture.json` records the source commit, viewport, frontend index digest, and image digest. Review the image, update `upstream.lock.json`'s dashboard digest, then regenerate its web variants:

```sh
npm run sync:content -- --local /home/leodeng/Sync/Projects/CarbonPanel
npm run build
```

The original real-host screenshot is excluded from current assets and from content sync. Do not restore it. Replacing current files does not remove prior Git history, original GitHub attachments, or earlier deployment snapshots.

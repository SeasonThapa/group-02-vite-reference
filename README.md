# Group 02 Vite Reference

Minimal Vite static site used by Scenario 2 system tests (`tests/Platform.SystemTests/ScenarioTwoTests.cs`) for the Group 02 Netlify-clone deployment platform.

## Build & Output

- Build command: `npm ci && npm run build`
- Output directory: `dist`

At build time, `vite.config.js` reads `process.env.URL` (set by the platform build container) and embeds it into the static bundle.

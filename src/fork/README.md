# Code of the Lizmap fork

These files are copied **unchanged** from the Lizmap fork
[Seboon/lizmap-web-client](https://github.com/Seboon/lizmap-web-client), branch `fork-3.9.11`,
commit `82a548b` (2026-10-12), same paths under `assets/src/`:

- `modules/measures/ElevationProfile.js`: map side of the elevation profile (lines, requests, state);
- `components/measures/ElevationProfile.js`: `<lizmap-elevation-profile>` (layer tree and graph);
- `modules/measures/Geodesy.js`, `Keyboard.js`, `Labels.js`, `Settings.js`, `Styles.js`: shared with
  the measure tools of the fork.

To update them, copy them again from the fork, then `npm run build` and `npm test`. Do not edit
them here: the differences with the official Lizmap are handled by `src/shims/`, `src/index.js`
and `build.mjs`.

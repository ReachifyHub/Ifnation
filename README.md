# The Ledger — IFNation-Style Pure 2D / 2.5D Remotion Animation

Pure 2D / 2.5D multi-plane landscape (`1920×1080`, 16:9) Remotion animation built for Universal Render Cloud (URC) Modal CPU workers. **Zero Three.js / Zero WebGL / Zero 3D dependencies.**

- **Duration:** `116.4s` (`114.855s` voiceover + ~1.55s fade-to-black tail)
- **Shots:** All **48 shots** across **7 acts** synced to the uploaded word-level JSON and production cue sheet.
- **Caption Fixes Applied:** `"stain napkin"` → `"stained napkin"` (Shot 44), `"2,400,000"` → `"$2,400,000"` (Shot 07), `"the ledger"` → `"The Ledger"` (Shot 23).

## Before Final Render
1. Place your real voiceover recording at **`public/audio/voiceover.mp3`**.
2. Run `npm run download-assets` to fetch real CC0 flat 2D albedo textures into `public/textures/` and verify the required CC0 SFX targets inside `public/audio/sfx/`.
3. Run a **Draft Preview (`5s @ 0.5x`)** first:
   ```bash
   npm run render:draft
   ```
   (Or upload the packaged `.zip` to URC and click Draft Preview `5s @ 0.5x`.)
4. Full render:
   ```bash
   npm run render
   ```

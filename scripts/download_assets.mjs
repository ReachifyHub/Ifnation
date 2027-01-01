#!/usr/bin/env node
/**
 * Downloads real CC0 2D flat albedo textures (Poly Haven / ambientCG) and
 * documents target paths for real CC0 SFX & ambience under public/audio/sfx/.
 *
 * Usage: node scripts/download_assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const ROOT = process.cwd();
const TEX_DIR = path.join(ROOT, 'public', 'textures');
const SFX_DIR = path.join(ROOT, 'public', 'audio', 'sfx');

fs.mkdirSync(TEX_DIR, { recursive: true });
fs.mkdirSync(SFX_DIR, { recursive: true });

// Real CC0 1K flat albedo/color textures from Poly Haven
const CC0_TEXTURES = [
  {
    name: 'terrazzo_color.jpg',
    url: 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/terrazzo_tile_01/terrazzo_tile_01_diff_1k.jpg',
  },
  {
    name: 'brick_color.jpg',
    url: 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/red_brick/red_brick_diff_1k.jpg',
  },
  {
    name: 'wood_table_color.jpg',
    url: 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/dark_wooden_planks/dark_wooden_planks_diff_1k.jpg',
  },
  {
    name: 'asphalt_color.jpg',
    url: 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_diff_1k.jpg',
  },
];

// Target CC0 SFX filenames referenced in src/data/cues.ts
// Fetch CC0-licensed recordings from https://freesound.org (filter: Creative Commons 0)
// or https://kenney.nl/assets/category:Audio
const REQUIRED_SFX = [
  'airport_chime.mp3',
  'watch_clink.mp3',
  'focus_shimmer.mp3',
  'coin_clink.mp3',
  'paper_slide.mp3',
  'door_latch.mp3',
  'mug_clink.mp3',
  'scissors_snip.mp3',
  'ui_tap.mp3',
  'door_whoosh.mp3',
  'camera_shutter.mp3',
  'paper_thump.mp3',
  'engine_rev.mp3',
  'pen_scratch.mp3',
  'clock_tick.mp3',
  'piano_low.mp3',
  'plastic_thud.mp3',
  'diner_bell.mp3',
  'switch_clunk.mp3',
  'jack_unplug.mp3',
  'trash_lid.mp3',
  'warm_chord.mp3',
  'amb_airport.mp3',
  'amb_acoustic_bed.mp3',
  'amb_studio.mp3',
  'amb_rain.mp3',
  'amb_crowd.mp3',
  'amb_diner_warm.mp3',
];

function download(url, dest) {
  return new Promise((resolve) => {
    const file = fs.createWriteStream(dest);
    https
      .get(url, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          fs.unlink(dest, () => {});
          download(res.headers.location, dest).then(resolve);
          return;
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlink(dest, () => {});
          console.log(`[skip] ${path.basename(dest)} (HTTP ${res.statusCode})`);
          resolve(false);
          return;
        }
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`[ok]   ${path.basename(dest)}`);
          resolve(true);
        });
      })
      .on('error', () => {
        file.close();
        fs.unlink(dest, () => {});
        console.log(`[skip] ${path.basename(dest)} (network error)`);
        resolve(false);
      });
  });
}

(async () => {
  console.log('Downloading CC0 flat 2D albedo textures...');
  for (const t of CC0_TEXTURES) {
    const dest = path.join(TEX_DIR, t.name);
    if (!fs.existsSync(dest)) await download(t.url, dest);
  }
  console.log('\nSFX target directory:', SFX_DIR);
  console.log('Required CC0 SFX files:', REQUIRED_SFX.length);
  const missing = REQUIRED_SFX.filter((f) => !fs.existsSync(path.join(SFX_DIR, f)));
  if (missing.length > 0) {
    console.log('Missing SFX files (replace with real CC0 recordings from freesound.org / kenney.nl):');
    for (const f of missing) console.log('  - public/audio/sfx/' + f);
  }
  console.log('\nAlso place your real voiceover MP3 at: public/audio/voiceover.mp3');
})();

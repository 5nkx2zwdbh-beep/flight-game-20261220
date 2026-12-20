// Ring Runner hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output and
// writes /output/dossier.json with the vendored make.fun library,
// exactly as the kit starter prescribes. Hand-written 2026-12-20.
// The game itself is game/index.html: an original chase-view flight
// game over a valley — gold target rings, snow-capped mountains, a
// river, a lit runway at the finish, and altitude / speed / heading
// gauges on the HUD, steered by keyboard or mouse.
// Screenshots are real headless-Chromium renders of the title, the
// ring chase, the homecoming and the out-of-time screen, viewed
// before entry. Local run: MAKEFUN_OUTPUT_DIR=out node main.ts
// Revised once by hand: caps copied from the flight kit starter.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('ring-runner dossier written: game, screenshots, dossier.json');
} catch (err) {
  if (err instanceof DossierError) console.error(String(err));
  throw err;
}

// Ashfall Colony's deterministic hand-in. Node 22+, standard library only.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const sourceDirectory = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
mkdirSync(outputDirectory, { recursive: true });
for (const directory of ['game', 'screenshots']) {
  cpSync(join(sourceDirectory, directory), join(outputDirectory, directory), { recursive: true });
}
writeFileSync(join(outputDirectory, 'dossier.json'), buildDossier(outputDirectory, caps));

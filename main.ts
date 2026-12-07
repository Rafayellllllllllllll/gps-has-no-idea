// Writes one lost-driver GPS joke line to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Recalculating. You missed the exit. The good news is I have a new route; the bad news is it begins, once again, with please make a U-turn.");

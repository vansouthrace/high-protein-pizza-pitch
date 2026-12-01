// Pitch the 1 kg High-Protein Pizza (make.fun, program/v1).
// Writes the short pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PITCH =
  'Forget protein bars: this kilo of pizza carries 130 g of protein and actually tastes like pizza. Mix strong bread flour with Greek yoghurt for a dough that rises in an hour; spread passata; layer 250 g mozzarella, 180 g chicken breast and a scattering of lean ham; bake at 250°C until the edges char. Four thick slices, 32 g of protein each, and not a single one tastes like diet food.';

// The gate accepts 1 to 600 characters: refuse to write anything over the limit
// rather than hand in an entry that can never be judged.
if (PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-600 gate`);
}
if (PITCH.trim() !== PITCH) throw new Error('pitch has leading or trailing whitespace');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PITCH + '\n');
console.log(`wrote entry.txt (${PITCH.length} characters)`);

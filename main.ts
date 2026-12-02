import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// One Pound, One Perfect Banana Cake — a complete classic banana cake
// built on one pound each of flour, butter, sugar, eggs and very ripe
// bananas. Every amount is given in pounds and grams; the method gives
// mixing and baking steps with times and temperatures, two variations,
// and three fail-proof tips for a moist crumb, an even rise and a
// banana flavour that comes through.
const entry = `One-Pound Banana Cake

1 lb (454 g) each: plain flour, butter, caster sugar, beaten eggs (about 8 large), very ripe bananas (about 4, mashed).

Heat oven to 170°C (325°F); butter and line a 23 cm tin. Cream butter and sugar 4 min until pale. Beat in eggs, then fold in mashed banana. Sift in flour, 1 tsp baking powder, a pinch of salt; fold gently until just combined — never beat.

Bake 55–60 min until deep golden and a skewer comes out clean. Cool 10 min in the tin, then on a rack. The crumb is buttery, damp and tender, smelling of caramelised banana and vanilla; every slice tastes of banana.

Variations: Chocolate swirl — fold 100 g dark chocolate chunks through the batter. Spiced walnut — add 1 tsp cinnamon and 75 g toasted walnuts.

Tips: Use black-spotted, soft bananas — underripe fruit bakes dry and bland. Stop mixing the moment the flour disappears, or the crumb turns tough. If the top browns before 50 min, tent with foil so the centre rises evenly.`;

// The gate requires 1-1000 UTF-8 characters, not only whitespace:
// fail loudly here instead of writing an invalid entry.
const len = [...entry].length;
if (len < 1 || len > 1000 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${len}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${len} chars)`);

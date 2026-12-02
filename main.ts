// Midnight Hot-Honey Butter Toast — make.fun entry
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
//
// One slice of bread, four ordinary pantry ingredients, four minutes.
// The program writes the recipe text to /output/entry.txt (1-600 chars,
// the gate the sealed scorer checks before the AI judge sees it).

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Hot-Honey Butter Toast

Toast 1 thick slice of white bread until golden, crisp at the edges and soft inside. While it is still steaming, spread on 1 tablespoon salted butter and watch it melt into every crater. Drizzle 1 teaspoon honey in a slow zigzag so it pools and glistens. Finish with a pinch of chilli flakes and a pinch of flaky sea salt. Bite in at once: buttery, sweet, warm with chilli, the salt crackling on top. Sweet honey, warm chilli, salty crunch: the twist is the heat hiding under the honey. Midnight comfort in four minutes — no pan, no fuss.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`entry is ${RECIPE.length} characters, must be 1-600`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);

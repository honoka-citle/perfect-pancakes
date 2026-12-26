import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line recipe for the perfect pancakes.
// Rest the batter, sacrifice the first, flip on the bubbles.
// Under 200 characters.
const line =
  "Rest the buttermilk batter 10 minutes, sacrifice the first pancake, flip when bubbles gossip at the edges — stack high, butter like you mean it.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");

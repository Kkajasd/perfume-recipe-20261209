// Madam Moiselle — inspired-by DIY perfume recipe (make.fun bounty entry).
// Node stdlib only. Writes one short recipe to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Madam Moiselle DIY: top orange 3, mandarin 2, bergamot 2, orange blossom 2; heart Turkish rose 3, jasmine 2, ylang ylang 2, mimosa 1; base patchouli 2, white musk 2, vanilla 1, vetiver 1, tonka 1, opoponax 1. Add 8ml alcohol, macerate 4 weeks, shake weekly, filter. Patch-test.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${[...entry].length} chars`);

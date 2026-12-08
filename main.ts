import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Bloom the seasoning sachet in sizzling garlic oil until it crackles amber, then pour it back over the noodles so the broth smells roasted and tastes twice as deep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

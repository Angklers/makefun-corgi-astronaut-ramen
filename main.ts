import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Corgi Astronaut Slurping Ramen in Zero Gravity — one original picture, copied to entry.png in the output dir for the judge.
const description =
  "A cheerful corgi in a tiny astronaut suit floats in zero gravity beside a round window over Earth, slurping instant ramen with chopsticks while the noodle cup, egg and green onions drift around it.";

console.log(description);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), description + "\n", "utf8");

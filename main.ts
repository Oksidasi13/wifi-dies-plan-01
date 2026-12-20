import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "If the Wi-Fi dies for good, I'll finally learn my neighbors' names by knocking on doors holding the dead router like a casserole.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");

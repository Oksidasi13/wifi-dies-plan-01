import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one plan: meet the neighbors at last, dead router held
// out like a casserole, and ask whose password pairs well with it.
const sentence =
  "When the Wi-Fi dies for good, I'll finally meet my neighbors — knocking door to door with the dead router held out like a casserole, asking whose password pairs well with it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");

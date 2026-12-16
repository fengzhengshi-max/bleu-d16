// Bleu-inspired kitchen perfume: one measured recipe, printed to the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Citrus Woods (50 g)

Weigh into a clean glass bottle:
- Grapefruit oil: 1.6 g
- Lemon oil: 1.2 g
- Mint oil: 0.4 g
- Ginger oil: 0.8 g
- Cedarwood oil: 1.8 g
- Sandalwood oil: 1.6 g
- Incense oil: 0.6 g
- Perfumer's alcohol: 42.0 g

Citrus and mint open bright and cool; ginger adds clean heat over a dry cedarwood, sandalwood and incense base.

Mixing: Add oils first, then alcohol. Cap and shake gently for 30 seconds until clear.
Maceration: Rest cool and dark for 3 weeks, shaking daily for the first week. Filter any sediment through a coffee filter into a dark spray bottle.

Safety: Patch-test one spray on your inner forearm, wait 24 hours, and do not use it if irritation appears; keep sprayed skin out of strong sun, as citrus oils can sensitize it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe + "\n", "utf8");
console.log(recipe);
console.log(`\n[${recipe.length + 1} characters]`);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell ice to a penguin in one line.
// The angle: a gentoo penguin courts his mate by presenting a pebble,
// and she inspects it against every rival's offering before deciding.
// So do not sell him cold — sell him the diamond upgrade: an inspected
// pebble is forgotten, a sparkling diamond gets a yes before it melts.
const pitch =
  "You're a penguin courting her with a pebble she'll inspect and forget — bring a diamond instead: fist-sized Antarctic ice cut to sparkle at dawn; she'll say yes before it melts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
console.log(`pitch: ${pitch.length} chars`);
console.log(`wrote ${join(outDir, "entry.txt")}`);

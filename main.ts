// run287 — "What You'd Do With Your Last $100": one line, 164 chars.
// The program writes the chosen line byte-identical to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One dinner at the steakhouse I've walked past every payday for six years: the $74 ribeye, with the other $26 left as the tip, because I used to be the waiter there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside the 1-280 gate`);
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

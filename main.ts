// Four Minutes, Thirty-Eight Kilometres — entry program.
// Writes the committed phone screenshot to the output directory as
// entry.png. Node standard library only; no network, no dependencies.
// Compatible with both Node (>=22, type stripping) and Bun.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate limits from RULES.txt: whole PNG or JPEG, at most 1 MiB.
const MAX_BYTES = 1024 * 1024;

const image = readFileSync(join(here, "entry.jpg"));

// Refuse to ship anything that is not a JPEG within the size gate.
const isJpeg = image[0] === 0xff && image[1] === 0xd8;
if (!isJpeg) {
  throw new Error("entry.jpg is not a JPEG file");
}
if (image.length > MAX_BYTES) {
  throw new Error(`entry.jpg is ${image.length} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), image);

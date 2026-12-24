import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "2 a.m., 47 door-opens: I panicked, ordered celery, and chilled the emptiness beautifully.\n";

// Gate self-check: one line, at most 15 words, 1-100 characters (newline excluded).
const line = entry.trimEnd();
const words = line.split(/\s+/).length;
if (words > 15 || line.length < 1 || line.length > 100) {
  throw new Error(`entry outside gate: ${words} words, ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);

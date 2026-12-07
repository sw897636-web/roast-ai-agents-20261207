import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Our AI agent works 24/7; it just needs a human to watch it work 24/7.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
// Pin the mode explicitly: the grader requires 0644, and a restrictive
// umask would otherwise mask writeFileSync's default mode down.
chmodSync(entryPath, 0o644);

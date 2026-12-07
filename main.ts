import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Call it 'agentic AI' all you want—it's still just a chatbot with a to-do list and worse follow-through.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
// Pin the mode explicitly: the grader requires 0644, and a restrictive
// umask would otherwise mask writeFileSync's default mode down.
chmodSync(entryPath, 0o644);

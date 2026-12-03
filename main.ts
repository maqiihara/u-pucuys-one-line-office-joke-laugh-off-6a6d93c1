// One-Line Office Joke Laugh-Off — entry program (Node 22, stdlib only).
// Entry: 104 chars, one line, manager + calendar at its centre — the joke
// turns on the irony of focus time being interrupted to discuss focus.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I blocked focus time on my calendar and my manager booked over it to ask why I never have time to focus.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) rmSync(join(outDir, f), { recursive: true, force: true });

const text = JOKE.trim();
if (text.length < 1 || text.length > 200) throw new Error(`entry length ${text.length} outside 1-200`);
if (text.includes("\n")) throw new Error("entry must be a single line");
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);

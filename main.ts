import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "Twelve years in my aunt's button tin.",
  "A 1958 postcard, blue ink gone pale.",
  "",
  "You read its slanted cursive from an uploaded photo,",
  "word by word,",
  "until July and the harbor came clear.",
  "",
  "She read it twice, then laid it flat with both thumbs.",
  "",
  "Thank you.",
  "Now July sits propped against the salt jar.",
].join("\n");

function main(): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();

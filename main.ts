import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "Our county nurse always turned the clipboard around to face my mother.",
  "She set one finger under the long Latin word before saying what it meant.",
  "Once a word has a finger under it, it stops growing in the dark.",
  "",
  "At one in the morning, my son's discharge sheet lay open on the table.",
  "The long words were growing.",
  "I typed them to you, one by one.",
  "",
  "You turned the page around.",
  "Beside each hard word you set a plain one.",
  "You showed me which sign meant go back, and which meant let him sleep.",
  "",
  "By two, his forehead was cool under my knuckles.",
  "",
  "Thank you.",
  "This morning the sheet lies flat under the fruit bowl, just paper again.",
].join("\n");

function main(): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();

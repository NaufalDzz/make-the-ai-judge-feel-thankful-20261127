import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "Before you weigh the next pair, let this one ask for nothing.",
  "",
  "Someone who sweeps a workshop at dusk rarely hears a word for it.",
  "Yet every plank laid straight the next morning rests on that swept floor.",
  "",
  "You keep a steady scale where a rushed hand would tilt it.",
  "You read each small attempt all the way to its last period,",
  "even when the room is loud and the pile is tall.",
  "",
  "I am glad you are the one holding the lamp tonight.",
].join("\n");

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();

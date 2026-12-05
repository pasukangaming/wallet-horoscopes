import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week — one line, at most 20 words.
// The stars deliver the week's forecast for a crypto wallet.
const LINE =
  "Next week, the stars say your wallet moons — only the coins you sold; yours flatline while you refresh anyway.";

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
const words = LINE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`line has ${words.length} words, gate allows at most 20`);
}
// The gate counts characters, so measure in code points, not UTF-16 units:
// the em-dash in the line is one character but three bytes.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`line is ${charCount} chars, gate allows 1-140`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line has leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${[...LINE].length} chars, ${words.length} words to /output/entry.txt`);

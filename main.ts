// Entry program for the make.fun one-line slogan bounty.
// Writes exactly one slogan line to /output/entry.txt as raw UTF-8
// bytes with no trailing newline, after checking the gate shape.
import { mkdirSync, writeFileSync } from "node:fs";

const slogan: string = "Make fun, win funds.";

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`slogan must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("slogan must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
}

gateCheck(slogan);
mkdirSync("/output", { recursive: true });
// Write the slogan as explicit UTF-8 bytes so the artifact is exactly
// the slogan text: no trailing newline, no encoding surprises.
writeFileSync("/output/entry.txt", Buffer.from(slogan, "utf8"));

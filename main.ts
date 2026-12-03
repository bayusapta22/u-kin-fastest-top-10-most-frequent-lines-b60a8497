import { readdirSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";

// Fastest top-10 most frequent lines.
// Reads the single /input/<id>.in file, writes /output/<id>.out.
// Lines split on LF only; empty lines ignored; CR is part of a line.
// Byte order = latin1 string order (one char per byte).

const inputDir = "/input";
const outputDir = "/output";

const names = readdirSync(inputDir);
let inName = "";
for (const n of names) {
  if (n.endsWith(".in")) { inName = n; break; }
}
if (!inName) inName = names[0];
const id = inName.slice(0, inName.length - 3);

const buf = readFileSync(inputDir + "/" + inName);
const counts = new Map<string, number>();
const LF = 10;
let start = 0;
let idx: number;
while ((idx = buf.indexOf(LF, start)) !== -1) {
  if (idx > start) {
    const line = buf.toString("latin1", start, idx);
    const prev = counts.get(line);
    counts.set(line, prev === undefined ? 1 : prev + 1);
  }
  start = idx + 1;
}
if (start < buf.length) {
  const line = buf.toString("latin1", start, buf.length);
  const prev = counts.get(line);
  counts.set(line, prev === undefined ? 1 : prev + 1);
}

// Keep the best 10 in sorted order (count desc, line asc in byte order)
// in a fixed array, shifting by hand instead of splice. `n` is how many
// slots are filled; the array stays sorted best-first.
const topLine: string[] = new Array(10);
const topCount: number[] = new Array(10);
let n = 0;
for (const [line, count] of counts) {
  if (n === 10) {
    const wLine = topLine[9];
    const wCount = topCount[9];
    if (count < wCount || (count === wCount && line >= wLine)) continue;
    n = 9;
  }
  let i = n;
  while (i > 0) {
    const pCount = topCount[i - 1];
    if (count < pCount || (count === pCount && line >= topLine[i - 1])) break;
    topLine[i] = topLine[i - 1];
    topCount[i] = pCount;
    i--;
  }
  topLine[i] = line;
  topCount[i] = count;
  n++;
}

let out = "";
for (let i = 0; i < n; i++) out += topCount[i] + " " + topLine[i] + "\n";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + id + ".out", Buffer.from(out, "latin1"));

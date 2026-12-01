import * as fs from "node:fs";

// functions
function count(idMap: Map<string, number>, line: string): number {
  const curr = idMap.get(line);
  return curr ? curr + 1 : 1;
}

function solve(ids: string[], part: 1 | 2): number {
  const idMap = new Map<string, number>();
  for (const id of ids) {
    idMap.set(id, count(idMap, id));
  }

  const sorted = (
    part === 1
      ? [...idMap.entries()].sort((a, b) => b[1] - a[1])
      : [...idMap.entries()].sort((a, b) => a[1] - b[1])
  ).map(([key]) => key);
  return parseInt(sorted[0]!) * parseInt(sorted[1]!) * parseInt(sorted[2]!);
}

function test(res: number, expect: number) {
  if (res !== expect) {
    console.log(`FAIL: expected ${expect}, received ${res}`);
  } else {
    console.log("PASS");
  }
}

// test
const testFile = fs.readFileSync("./inputs/day1.test.txt", "utf-8");
const testLines = testFile.split("\n");
test(solve(testLines, 1), 186276);
test(solve(testLines, 2), 193050);

// main
const file = fs.readFileSync("./inputs/day1.txt", "utf-8");
const lines = file.split("\n");
console.log(solve(lines, 1));
console.log(solve(lines, 2));

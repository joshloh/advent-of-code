import * as fs from "node:fs";

// globals
const idMap = new Map<string, number>();

function getNext(idMap: Map<string, number>, line: string): number {
  const curr = idMap.get(line);
  return curr ? curr + 1 : 1;
}

// main
const file = fs.readFileSync("./day1.txt", "utf-8");
const lines = file.split("\r\n");
for (const line of lines) {
  idMap.set(line, getNext(idMap, line));
}

const sortedMap = [...idMap.entries()].sort((a, b) => b[1] - a[1]);
const sorted = sortedMap.map(([key]) => key);

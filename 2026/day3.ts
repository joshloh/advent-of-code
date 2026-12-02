import * as fs from "node:fs";

function solve(lines: string[]): number {
  return 0;
}

function test(res: number, expect: number) {
  if (res !== expect) {
    console.log(`FAIL: expected ${expect}, received ${res}`);
  } else {
    console.log("PASS");
  }
}

// test
const testFile = fs.readFileSync("./inputs/day3.test.txt", "utf-8");
const testLines = testFile.split("\n");
test(solve([""]), 0);
test(solve(testLines), 0);

// main
const file = fs.readFileSync("./inputs/day3.txt", "utf-8");
const lines = file.split("\n");
console.log(solve(lines));

import * as fs from "node:fs";
import { test } from "./util/test.ts";

function solve(file: string) {
  const inputs = file.split("\n");
  let counter = 0;
  for (const input of inputs) {
    counter += findMinInstructions(input);
  }
  return counter;
}

function findMinInstructions(inputL: string): number {
  return 0;
}

// test
test(findMinInstructions("rgbrgbrgbr"), 3);
test(findMinInstructions("?rv"), 2);
test(findMinInstructions("o??v???y"), 5);
test(findMinInstructions("??bg?v??"), 4);
test(findMinInstructions("??b?????"), 1);
test(findMinInstructions("???"), 1);

// main
const file = fs.readFileSync("./inputs/day4.txt", "utf-8");
console.log(solve(file));

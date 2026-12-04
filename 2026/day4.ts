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

function findMinInstructions(input: string): number {
  for (let i = 1; i < input.length; i++) {
    // split the string up into x substrings and run the matcher check on them
    const subStrings = chunkString(input, i);
    // for each character of each string, check that they all match
    let subStringValid = true;
    for (let j = 0; j < subStrings[0]!.length; j++) {
      const set = new Set();
      for (const subString of subStrings) {
        if (j < subString.length) {
          if (subString[j] !== "?") {
            set.add(subString[j]);
          }
        }
      }
      // if set is > 1 then this substring length is invalid
      if (set.size > 1) {
        subStringValid = false;
      }
    }
    if (subStringValid) return i;
  }
  return input.length;
}

function chunkString(str: string, len: number): string[] {
  const chunks = [];
  for (let i = 0; i < str.length; i += len) {
    chunks.push(str.slice(i, i + len));
  }
  return chunks;
}

// test
test(findMinInstructions("rgbrgbrgbr"), 3);
test(findMinInstructions("?rv"), 2);
test(findMinInstructions("o??v???y"), 5);
test(findMinInstructions("??bg?v??"), 4);
test(findMinInstructions("??b?????"), 1);
test(findMinInstructions("???"), 1);
test(findMinInstructions("roygbv"), 6);
test(
  findMinInstructions("rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"),
  16,
);

// main
const file = fs.readFileSync("./inputs/day4.txt", "utf-8");
console.log(solve(file));
console.log(solve(file.replace(/[\r\n]+/g, "")));

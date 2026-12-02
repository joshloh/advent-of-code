import * as fs from "node:fs";

const waypoints = "roygbv";
const custSort = "rvbgyo";

function getDist(start: string, end: string) {
  let delta = waypoints.indexOf(end) - waypoints.indexOf(start);
  return delta <= 0 ? (delta += 6) : delta;
}

function solve(path: string): number {
  let curr = "r";
  let dist = 0;
  for (const wp of path) {
    dist += getDist(curr, wp);
    curr = wp;
  }
  return dist;
}

function solve2(path: string): number {
  const rearranged = path
    .split("")
    .sort((a, b) => custSort.indexOf(a) - custSort.indexOf(b))
    .join("");
  return solve(rearranged);
}

function test(res: number, expect: number) {
  if (res !== expect) {
    console.log(`FAIL: expected ${expect}, received ${res}`);
  } else {
    console.log("PASS");
  }
}

// test
test(solve("roygbv"), 11);
test(solve("vbgyor"), 30);
test(solve("vvvvvv"), 35);

// test
test(solve2("vrvbvg"), 33);
test(solve2("groovyyoyo"), 55);
test(solve2("roygbvroygbvroygbv"), 103);

// main
const file = fs.readFileSync("./inputs/day2.txt", "utf-8");
console.log(solve(file));
console.log(solve2(file));

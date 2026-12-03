import * as fs from "node:fs";

type Coord = {
  x: number;
  y: number;
};

type Square = {
  a: Coord;
  b: Coord;
  c: Coord;
  d: Coord;
};

function solve(map: string): number {
  const lines = map.split("\n");
  let countSquares = 0;
  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[y]!.length; x++) {
      if (lines[y]![x] === "#") {
        const minDim = Math.min(lines.length - y, lines[y]!.length - x);
        for (let dim = 1; dim < minDim; dim++) {
          if (isSquare({ x, y }, dim, lines)) countSquares += 1;
        }
      }
    }
  }
  return countSquares;
}

// checks, for a given dimension, if the starting point forms a square in cardinal directions
function isSquare(start: Coord, dim: number, grid: string[]) {
  if (
    grid[start.y]![start.x + dim] === "#" &&
    grid[start.y + dim]![start.x] === "#" &&
    grid[start.y + dim]![start.x + dim] === "#"
  ) {
    return true;
  }
  return false;
}

// checks, for a given dstart point and dimension, how many square rotations there are
// e.g. [0,0] dim 4
// no rotation [0,0] [4,0] [4,4] [0,4]
// r1          [0,0] [3,1] [2,4] [-1,3]
// r2          [0,0] [2,2] [0,4] [-2,2]
// r3          [0,0] [1,3] [-2,4] [-3,1]

// e.g. dim 3
// [0,0] [3,0] [3,3] [0,3]
// [0,0] [2,1] [1,3] [-1,2]
// [0,0] [1,2] [-1,3] [-2,1]

// e.g. dim2
// [0,0] [2,0] [2,2] [0,2]
// [0,0] [1,1] [0,2] [-1,1]

// dim5
// [0,0] [5,0] [5,5] [0,5]
// [0,0] [4,1] [3,5] [-1,4]
// [0,0] [3,2] [1,5] [-2,3]
// [0,0] [2,3] [-1,5] [-3,2]
// [0,0] [1,4] [-3,5] [-4,1]

// given a starting point and a dim, generate all possible rotations
function generateRotations(start: Coord, dim: number): Square[] {
  const squares = [];
  for (let index = 0; index < dim; index++) {
    const square = {
      a: start,
      b: { x: start.x + dim - index, y: start.y + index },
      c: { x: start.x + dim - 2 * index, y: start.y + dim },
      d: { x: start.x - index, y: start.y + dim - index },
    };
    squares.push(square);
  }
  return squares;
}

// console.log("roto test ", generateRotations({ x: 0, y: 0 }, 5));

// assume start already has a tree
function hasTrees(sq: Square, grid: string[]) {
  if (grid[sq.b.y] === undefined || grid[sq.c.y] === undefined || grid[sq.d.y] === undefined) {
    return false;
  }
  if (
    grid[sq.b.y]![sq.b.x] === "#" &&
    grid[sq.c.y]![sq.c.x] === "#" &&
    grid[sq.d.y]![sq.d.x] === "#"
  ) {
    return true;
  }
  return false;
}

console.log(
  "aaaaa",
  hasTrees({ a: { x: 1, y: 0 }, b: { x: 4, y: 1 }, c: { x: 3, y: 4 }, d: { x: 0, y: 3 } }, [
    ".#...",
    "....#",
    ".....",
    "#....",
    "...#.",
  ]),
);

function solve2(map: string): number {
  const lines = map.split("\n");
  let countSquares = 0;
  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[y]!.length; x++) {
      if (lines[y]![x] === "#") {
        const minDim = Math.min(lines.length, lines[y]!.length);
        for (let dim = 1; dim < minDim; dim++) {
          const rotations = generateRotations({ x, y }, dim);
          // console.log("rotos generates", rotations);
          for (const rotation of rotations) {
            if (hasTrees(rotation, lines)) countSquares += 1;
          }
        }
      }
    }
  }
  return countSquares;
}

function test(res: number, expect: number) {
  if (res !== expect) {
    console.log(`FAIL: expected ${expect}, received ${res}`);
  } else {
    console.log("PASS");
  }
}

// test cases
const tests1 = [
  {
    input: `#...#
.....
.....
.....
#...#`,
    expect: 1,
  },
  {
    input: `.#..#
.....
.....
.#..#
.....`,
    expect: 1,
  },
  {
    input: `.....
.....
.##..
.##..
.....`,
    expect: 1,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    expect: 1,
  },
  {
    input: `#..#
.##.
.##.
#..#`,
    expect: 2,
  },
  {
    input: `#...#
.....
..#.#
.....
#.#.#`,
    expect: 2,
  },
  {
    input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
    expect: 2,
  },
  {
    input: `.##..
.##.#
.....
#.##.
..##.`,
    expect: 2,
  },
  {
    input: `#.#.#
.....
#.#.#
.....
#.#.#`,
    expect: 5,
  },
  {
    input: `#####
#####
#####
#####
#####`,
    expect: 30,
  },
];

const tests2 = [
  {
    input: `#...#
.....
.....
.....
#...#`,
    expect: 1,
  },
  {
    input: `.#...
....#
.....
#....
...#.`,
    expect: 1,
  },
  {
    input: `..#..
.....
#...#
.....
..#..`,
    expect: 1,
  },
  {
    input: `....#..
.......
#......
.......
......#
.......
..#....`,
    expect: 1,
  },
  {
    input: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
    expect: 6,
  },
  {
    input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
    expect: 6,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    expect: 5,
  },
  {
    input: `#######
#######
#######
#######
#######
#######
#######`,
    expect: 196,
  },
];

// for (const t of tests1) {
//   test(solve(t.input), t.expect);
// }

for (const t of tests2) {
  test(solve2(t.input), t.expect);
}

// main
const file = fs.readFileSync("./inputs/day3.txt", "utf-8");
console.log(solve(file));
console.log(solve2(file));

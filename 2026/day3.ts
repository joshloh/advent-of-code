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

function solve(map: string, part: 1 | 2): number {
  const rows = map.split("\n");
  let countSquares = 0;
  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y]!.length; x++) {
      if (rows[y]![x] === "#") {
        const minLen =
          part === 2
            ? Math.min(rows.length, rows[y]!.length)
            : Math.min(rows.length - y, rows[y]!.length - x);
        for (let len = 1; len < minLen; len++) {
          const squares = generateSquares({ x, y }, len, part === 2);
          for (const square of squares) {
            if (hasTrees(square, rows)) countSquares += 1;
          }
        }
      }
    }
  }
  return countSquares;
}

// worked examples
// dim4
// no rotation [0,0] [4,0] [4,4] [0,4]
// r1          [0,0] [3,1] [2,4] [-1,3]
// r2          [0,0] [2,2] [0,4] [-2,2]
// r3          [0,0] [1,3] [-2,4] [-3,1]

// dim5
// [0,0] [5,0] [5,5] [0,5]
// [0,0] [4,1] [3,5] [-1,4]
// [0,0] [3,2] [1,5] [-2,3]
// [0,0] [2,3] [-1,5] [-3,2]
// [0,0] [1,4] [-3,5] [-4,1]

// given a starting point and a side length, generate squares
// only generates cardinal square if rotation
function generateSquares(start: Coord, dim: number, rotate?: boolean): Square[] {
  const squares = [];
  for (let index = 0; index < dim; index++) {
    const square = {
      a: start,
      b: { x: start.x + dim - index, y: start.y + index },
      c: { x: start.x + dim - 2 * index, y: start.y + dim },
      d: { x: start.x - index, y: start.y + dim - index },
    };
    squares.push(square);
    if (!rotate) break;
  }
  return squares;
}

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

// test cases
function test(res: number, expect: number) {
  if (res !== expect) {
    console.log(`FAIL: expected ${expect}, received ${res}`);
  } else {
    console.log("PASS");
  }
}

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

for (const t of tests1) {
  test(solve(t.input, 1), t.expect);
}
for (const t of tests2) {
  test(solve(t.input, 2), t.expect);
}

// main
const file = fs.readFileSync("./inputs/day3.txt", "utf-8");
console.log(solve(file, 1));
console.log(solve(file, 2));

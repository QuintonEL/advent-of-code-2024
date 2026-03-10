const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// parse each line into an array of numbers
const reports = input
  .trim()
  .split(/\r?\n/)
  .map((line) => line.trim().split(/\s+/).map(Number));

// each adjacent pair differs by at least 1 and at most 3
function isSafe(levels) {
  const diffs = [];
  for (let i = 0; i < levels.length - 1; i++) {
    // compare adjacent pair
    diffs.push(levels[i + 1] - levels[i]);
  }
  // check if diffs are within range
  const allInc = diffs.every((diff) => diff >= 1 && diff <= 3);
  const allDec = diffs.every((diff) => diff >= -3 && diff <= -1);
  return allInc || allDec;
}

// run each report through isSafe and keep only the safe ones
const safeCount = reports.filter(isSafe).length;
console.log(safeCount); //598

// console.log(isSafe([7, 6, 4, 2, 1])); // should be true
// console.log(isSafe([1, 2, 7, 8, 9])); // should be false
// console.log(isSafe([9, 7, 6, 2, 1])); // should be false
// console.log(isSafe([1, 3, 2, 4, 5])); // should be false
// console.log(isSafe([8, 6, 4, 4, 1])); // should be false
// console.log(isSafe([1, 3, 6, 7, 9])); // should be true

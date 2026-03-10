const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf8");

// parse each line into an array of numbers
const reports = input
  .trim()
  .split(/\n/)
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

// try removing one level and check if it becomes safe
function canBeSafe(levels) {
  // check if already safe
  if (isSafe(levels)) return true;

  // try removing each level and check if safe
  for (let i = 0; i < levels.length; i++) {
    // create new array with element at index i removed
    const modified = levels.filter((_, index) => index !== i);
    if (isSafe(modified)) return true;
  }
  return false;
}

// run each report through isSafe and keep only the safe ones
const safeCount = reports.filter(canBeSafe).length;
console.log(safeCount); //634

// console.log(canBeSafe([7, 6, 4, 2, 1])); // should be true
// console.log(canBeSafe([1, 2, 7, 8, 9])); // should be false
// console.log(canBeSafe([9, 7, 6, 2, 1])); // should be false
// console.log(canBeSafe([1, 3, 2, 4, 5])); // should be true (remove one)
// console.log(canBeSafe([8, 6, 4, 4, 1])); // should be true (remove one)
// console.log(canBeSafe([1, 3, 6, 7, 9])); // should be true

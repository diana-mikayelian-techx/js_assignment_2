// Part A

console.log("Part A: Utility Functions");

// Capitalizes each word
function capitalizeWords(text) {
  if (typeof text !== "string") return "";
  return text
    .split(" ")
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

console.log("capitalizeWords tests");
console.log("hello world :" + capitalizeWords("hello world"));
console.log("diana mikayelian : " + capitalizeWords("diana mikayelian"));
console.log(" ");

// Cuts text to max length
const truncateText = function (text, maxLength) {
  if (typeof text !== "string") return "";
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
};

console.log("truncateText tests");
console.log("JavaScript is amazing!(10) :", truncateText("JavaScript is amazing!", 10));
console.log("Short (10) : " + truncateText("Short", 10));
console.log("");

// Checks if number is even
const isEven = (num) => num % 2 === 0;

console.log("isEven tests ");
console.log("4 : " + isEven(4));
console.log("7 : " + isEven(7));
console.log("0 : " + isEven(0));
console.log("");

// Clamps number between min/max
function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

console.log("clamp tests ");
console.log("(15, 0, 10) : " + clamp(15, 0, 10));
console.log("(-5, 0, 10) : " + clamp(-5, 0, 10));
console.log("(5, 0, 10) : " + clamp(5, 0, 10));
console.log("");

// Returns average of array
const getArrayAverage = function (numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return 0;

  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }
  return sum / numbers.length;
};

console.log("getArrayAverage tests");
console.log("[1, 2, 3, 4] : " + getArrayAverage([1, 2, 3, 4]));
console.log("[10, 20, 30] : " + getArrayAverage([10, 20, 30]));
console.log("[] : " + getArrayAverage([]));
console.log("");

// Removes duplicates
const getUniqueValues = (array) => {
  if (!Array.isArray(array)) return [];
  return [...new Set(array)];
};

console.log("getUniqueValues tests");
console.log("[1, 2, 2, 3, 3, 4] : " + getUniqueValues([1, 2, 2, 3, 3, 4]));
console.log("[QA, JS, JS, Java] : " + getUniqueValues(["QA", "JS", "JS", "Java"]));
console.log("");

// Counts occurrences
const countOccurrences = (array, value) => {
  if (!Array.isArray(array)) return 0;

  let count = 0;
  for (let item of array) {
    if (item === value) {
      count++;
    }
  }
  return count;
};

console.log("countOccurrences tests");
console.log("[QA,JS,QA,JAVA],QA : " + countOccurrences(["QA", "JS", "QA", "Java"], "QA"));
console.log("([1, 1, 2, 3, 1], 1 : " + countOccurrences([1, 1, 2, 3, 1], 1));
console.log("[a,b,c], x : " + countOccurrences(["a", "b", "c"], "x"));
console.log("");


// ============================================
// Part B: Scope Simulation & Analysis
// ============================================

console.log("Part B: Scope Simulation & Analysis");

// Global variable → available everywhere
let appName = "JS Utils and Scope Playground";

console.log("Global scope test");
console.log("Global appName:", appName);
console.log("");

function scopeDemo() {
  // var → function scope
  var functionScopedVar = "I am function-scoped (var)";

  console.log("Inside scopeDemo - can access appName:", appName);
  console.log("Inside scopeDemo - functionScopedVar:", functionScopedVar);
  console.log("");

  if (true) {
    // let/const → block scope
    let blockLet = "I am block-scoped (let)";
    const blockConst = "I am block-scoped (const)";

    console.log("inside if block");
    console.log("Inside if - appName:", appName);
    console.log("Inside if - functionScopedVar:", functionScopedVar);
    console.log("Inside if - blockLet:", blockLet);
    console.log("Inside if - blockConst:", blockConst);
    console.log("");

    // nested function → can access outer variables
    function innerFunction() {
      console.log("inside innerFunction (nested)");
      console.log("innerFunction - appName:", appName);
      console.log("innerFunction - functionScopedVar:", functionScopedVar);
      console.log("innerFunction - blockLet:", blockLet);
      console.log("innerFunction - blockConst:", blockConst);
      console.log("");
    }

    innerFunction();
  }

  console.log("After if block (still inside scopeDemo)");
  console.log("After if - functionScopedVar:", functionScopedVar); // var still visible here
  console.log("");
}

scopeDemo();

console.log("Outside scopeDemo function");
console.log("Outside - appName:", appName);
console.log("");
  

// Part C

console.log("Part C: Hoisting & TDZ Debugger");

// --- var ---
console.log("var before declaration:", myVar); 
// undefined → var is hoisted

var myVar = 10;

console.log("var after declaration:", myVar);
console.log("");

// --- let ---
try {
  console.log("let before declaration:", myLet);
  // ReferenceError → let is in TDZ
} catch (e) {
  console.log("let before declaration ERROR:", e.message);
}

let myLet = 20;

console.log("let after declaration:", myLet);
console.log("");

// --- const ---
try {
  console.log("const before declaration:", myConst);
  // ReferenceError → const also in TDZ
} catch (e) {
  console.log("const before declaration ERROR:", e.message);
}

const myConst = 30;

console.log("const after declaration:", myConst);
console.log("");

// --- Function declaration (hoisted) ---
hoistedFunction(); // works → fully hoisted
function hoistedFunction() {
  console.log("Inside hoistedFunction");
}

console.log("");

// --- Function expression + var ---
try {
  hoistedExpressionVar();
  // TypeError → var is undefined during hoisting
} catch (e) {
  console.log("hoistedExpressionVar() ERROR:", e.message);
}

var hoistedExpressionVar = function () {
  console.log("Inside hoistedExpressionVar");
};

hoistedExpressionVar();
console.log("");

// --- Function expression + let ---
try {
  hoistedExpressionLet();
  // ReferenceError → let in TDZ
} catch (e) {
  console.log("hoistedExpressionLet() ERROR:", e.message);
}

let hoistedExpressionLet = function () {
  console.log("Inside hoistedExpressionLet");
};

hoistedExpressionLet();
console.log("");

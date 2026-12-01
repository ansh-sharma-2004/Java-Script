//Number to String

let score = 96;

console.log(typeof score);
console.log(typeof(score));
console.log(score);

score = "33a";
let marks = Number(score) ;
console.log(typeof(marks));
console.log(marks);

// "33" => 33
// "33a" => NaN
// Null => 0
// Undefined => Nan
// true/false => 1/0

//String to Boolean

let isWinning = 'false';
console.log(typeof(isWinning));

let boolIsWinning = Boolean (isWinning);
console.log(typeof(boolIsWinning));
console.log(boolIsWinning);

// 0 => false ; 1 => true
// "" => false ; "any" => true

// Number to String

let aNumber = 99;
console.log(typeof(aNumber));

let aStringNumber = String(aNumber);
console.log(typeof(aStringNumber));
console.log(aStringNumber);

//Operations
console.log("Operations");

let value = 9;
let negValue = -value;
console.log(typeof(negValue),negValue);

console.log(1 + 2);
console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 3);
console.log(1 + 2 + "3");
console.log(true * 1);
console.log(true && 0);    // Rule: If first is truthy → return second If first is falsy → return first
console.log(true || 0);
console.log(true && false);
console.log(+"");

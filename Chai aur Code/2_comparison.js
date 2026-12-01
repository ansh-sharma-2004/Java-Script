console.log("2" > 1);
console.log("34" > "54");
console.log(true >= 1);
console.log(true == 1);
console.log(false > "0");       //flase is not greater than falsy
console.log(true > "0");        //true(1) is greater than flasy

console.log([] == false);       //empty array is falsy
// [] => "" (string conversion) => false 
console.log(null == 0);         //null means something is there which is truthy
// null == undefined => true, everything else is false
console.log("" == 0);           //"" is falsy dont know why though
// "" => 0 (string conversion) => true 

// Rules when using (==)
// 1. If types differ then convert String to Number ("2" -> 2 ; "55" -> 5)
// 2. If boolean coonvert to number (false -> 0 ; true -> 1)
// 3. If Array convert to string ([] -> "" -> 0)

//false list, everything else is true unless == is involved which does weird stuff with coercion
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log("== weird");
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

// == is built different, it doesnt converts null to 0 meanwhile (>=, <=, <, >) do that so different result 

console.log(undefined == 0);
console.log(undefined < 0);
console.log(undefined <= 0);
console.log(undefined == null);

// === strict check, it checks value as well as 
console.log("=== Strict Check");
console.log("2"==2);
console.log("2"===2);
console.log("2"==="2");


let arr1  = [1,2,3,4,5,6,7];
let arr3 = new Array(1,2,3,4);
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);

//methods
arr1.push(1);    //adds element at last/end 
arr1.pop();     //removes element at the last/end
arr1.unshift(1); //adds element at start/first
arr1.shift()    //removes element at start/first

let str1 = arr1.join();
// console.log(typeof str1, str1);

// slice and splice
// console.log("A", arr1);

let arr4 = arr1.slice(0,5);     //copies part of array into a new array, old array stays unchanged 
//                              range is also cut, last index is not copied
// console.log("B", arr1);
// console.log(arr4);

let arr5 = [1,2,3,4,5,6,7,8,9,10];
let arrr6 = arr5.splice(5, );       //takes part of old array and makes a new array out of it, old array gets cut
//                                    range is moved as well, last index is not left out 
// console.log("C", arr5);
// console.log(arrr6);

let arr2 = ["abc","def","ghi","jkl","mno","pqr"];
let arr7 = ["stu", "vwx", "yza", "bcd", "efg", "hij"];
// arr2.push(arr7);        //pushes the entire array arr7 as a single element in the arr2, changes original array
// // console.log(arr2);
// let arr8 = arr2.concat(arr7);   //only returns the array so it needs to be stored in a new variable, doesnt change original array
// console.log(arr8);

// spread operator, easier than concat

let arr9 = [...arr2, ...arr7];      //...turns thd array into individual elements
// console.log(arr9);

let arr10 = [1,2,3,4,5,[6,7,8,9],10,[11,12,[13,14,15]]];
arr10 = arr10.flat(2);      //takes number as depth it would go inside the array, Infinite is used when depth is unknown
// console.log(arr10);

// console.log(Array.isArray("ABCD"));
// console.log(Array.from("ABCD"));        //takes another data structure and converts into array
// console.log(Array.from({name:"ABCD"})); //gives empty array as its not specified if keys or values should be made into array

let a = 10;
let b = 20;
let c= 30;
// console.log(Array.of(a,b,c));


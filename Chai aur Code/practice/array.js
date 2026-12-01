// {
// let arr1 = [1,2,3,4,5];
// console.log(arr1[0], arr1[arr1.length-1]);

// arr1.push(6);
// arr1.unshift(0);
// console.log(arr1);

// arr1.pop();
// arr1.shift();

// let i = 0;
// let count = 0;
// // while (arr1[i] !== undefined) {
// //     count = count+1,
// //     i = i++
// // }
// for (i = 0; arr1[i] != undefined ; i++) {
//     count = count+1;
// }
// console.log(count);

// console.log(arr1.includes(5));
// }

//intermediate
{
let arr2 = [1,2,3,4,5,6,7,8,9,10]
let sum = 0;
for (let i = 0; i < arr2.length; i++) {
    sum = sum + arr2[i];
}
console.log(sum);

let max = -Infinity;
for (i = 0; i<arr2.length; i++){
    if (arr2[i] > max){
        max = arr2[i];
    }
}
console.log(max);

let min = Infinity;
for (i = 0; i<arr2.length; i++){
    if (arr2[i] < min){
        min = arr2[i];
    }
}
console.log(min);

//reversi
let arr3 = [];
for (i = arr2.length-1; i >= 0; i--) {
    arr3.push(arr2[i])
}
console.log(arr3);

//frequency
console.log(arr2);
let obj1 = {};
for (i = 0; i<arr2.length; i++){
    if (!obj1.hasOwnProperty(arr2[i])){
        obj1[arr2[i]] = 1
    }
    else {
        obj1[arr2[i]]++
    }
}
console.log(obj1);

let arr4 = [1,1,1,2,3,4,5,6,6,6,7,8,9,10]
let arr5 = [...new Set(arr4)]
// console.log(arr4);
// for (i = 0; i<arr4.length; i++){
//     if (!arr5.includes(arr4[i])){
//         arr5.push(arr4[i])
//     }
// }
console.log(arr5);

//second largest number
let arr6 = [5,6,3,5,6,8,0,1]
arr6 = [...new Set(arr6)]
arr6.sort();   //i know this doesnt work with numbers higher than 9
console.log(arr6[arr6.length-2]);

//count even number
let countEven = 0;
for (i = 0; i<arr6.length; i++){
    if(arr6[i]%2 === 0){
        countEven++
    }
}
console.log(countEven);

//new array with only odd numbers
let arrOdd = [];
for (i = 0; i<arr6.length; i++){
    if(arr6[i]%2 === 1){
        arrOdd.push(arr6[i])
    }
}
console.log(arrOdd);


}


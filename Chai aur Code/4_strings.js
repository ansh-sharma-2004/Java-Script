// let str1 = "Hello";
// //console.log(str1.slice(-str1.length));
// let reverse="";
//  for (let i = str1.length-1; i >= 0; i--) {
//     reverse += str1[i];
//  }
// console.log(reverse);

// function paliCheck(str){
//     str = str.toLowerCase();
//     let reverse = '';
//     for (let i = str.length - 1; i >= 0; i--){
//         reverse += str[i];
//     }
//     return reverse === str;
//     // if (reverse === str){
//     //     return true;
//     //     // return console.log(`${str} is a palindrome`);
//     // }
//     // else{
//     //     return false;
//     //     // return console.log(`${str} is not a plaindrome`);
//     // }
// }
// console.log(paliCheck("abc"));    
// console.log(paliCheck("hah"));

// let a="eER"
// a = a.toLowerCase();
// console.log(a);

// function vowelCheck(str){
//     let vowels = ["a", "e", "i", "o", "u"];
//     str = str.toLowerCase();
//     let vowelCount = 0;
//     for (let i = 0; i < str.length; i++){
//         if (vowels.includes(str[i])){
//             vowelCount++;
//         }
//     }
//     return vowelCount;
// }
// console.log(vowelCheck("abCDAeIoZe"));

// function firstUnique(str){
//     let repeat = null;
//     for (let i = 0; i < str.length; i++) {
//         for (let j = i+1; j < str.length; j++){
//             // if (j === i){
//             // continue;
//             // }
//             if(str[j] != str[i]){
//                 return repeat = str[j]; 
//             }
//         }
//     }
// }
// console.log(firstUnique("AABBC"));

// function firstUnique(str) {
//     str = str.toLowerCase();

//     for (let i = 0; i < str.length; i++) {
//         let count = 0;

//         for (let j = 0; j < str.length; j++) {
//             if (str[i] === str[j]) {
//                 count++;
//             }
//         }

//         if (count === 1) {
//             return str[i];
//         }
//     }

//     return null;
// }

// console.log(firstUnique("AABBC")); // c


// function firstUnique(str){
// let map = {};
// for (let i of str) {
//     if (map[i]){
//         map[i]++;
//     }
//     else{
//         map[i] = 1;
//     }
// }

// for (let j in map){
//     if (map[j]==1) {
//         return j;
//     }
// }    
// return null;


// }
// console.log(firstUnique("AABBBCD"));

function isAnagram(str1,str2){
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();
    // console.log(str1, str2);
    let map1 = {};
    let map2 = {};
    let count = 0;
    if (str1.length === str2.length) {
        for (const i of str1) {
            if (map1[i]){
                map1[i]++;
            }
            else{
                map1[i] = 1;
            }
        }
        for (const j of str2) {
            if (map2[j]){
                map2[j]++;
            }
            else{
                map2[j] = 1;
            }
        }
        for (const x in map1){
            if (map1[x]===map2[x]){
                count++
            }
        }
        // console.log(map1,map2);
        if (count === str1.length){
            return true
        }
    }
    else{
        return false;
    }
}
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("listen", "help"));

// let map1 = {
//     "a": 2,
//     "b": 2
// }
// let map2 = {
//     "a": 2,
//     "b": 2
// }
// console.log(map1==map2);
{
let str = "www.abcd.com"
str = str.replace(".com" , "S")
console.log(str);
console.log(str.includes('pich'));
}

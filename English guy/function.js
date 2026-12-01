{
console.log("Functions");
function greet(name){
    console.log("Hello",name);
}
greet("Ansh");
function add(a,b) {
    return a+b;
}
console.log(add(2,3));
let addition= (a,b)=>a+b;
console.log(addition(5,7));

let arrowmult=(a,b)=>{          //arrowmult stores the function not the value of a*b
    return a*b;
}
console.log(arrowmult(9,9));
}

{
console.log("Vowel Count");
let vowelCheck=(A)=>{
    let count=0;
    A=A.toLowerCase();
    for (i of A){
        if (i==="a" || i==="e" || i==="i" || i==="o" || i==="u")
            count++;
    }
    console.log(count);
}
vowelCheck("Allah hu Akbar");
}

{
vowelCount=(B)=>{
    B=B.toLowerCase();
    let vowels="aeiou";
    let count=0;
    for (let i of B){
        if (vowels.includes(i)){
            count++;
        }
    }
    return count;
}
}
{
//methods are functions that are associated with an object or data structure such as .toUpperCase() only works with string not numbers
console.log("forEach");

let arr=[1,2,3,4,5];
arr.forEach(function print(val){
    console.log(val);
})
//callback function is typically a arrow function
arr.forEach((i)=>{
    console.log(i);
})
}
//Squares
{
console.log("Squares");
let nums=[2,4,8,16,32,64,128,256,512,1024];
let sqnums=[];
nums.forEach((i) => {
    sqnums.push(i*i);
    //console.log(i*i);
});
console.log(sqnums);

console.log("Callback Function");

//declared a function calAq which can be passed as paramter in forEach
function calSq(i){
    console.log(i*i);
    //console.log(i*i);
};
nums.forEach(calSq);
}
{
//map- it works like forEach but it creates a new array with the values returned by the callbackfunction, not just perform some operation
let num=[1,2,3,4,5];
let newnum=num.map(i=>{
    return i*i*i;
});
console.log(newnum);
}
{
//filter - it creates a new array with values that passed a certain condition 
let num=[1,2,3,4,5,6,7,8,9,10];
let even=num.filter((i)=>{
    return i%2===0;
});
console.log(even);
}
{
//reduce - it takes multiple inputs and returns a single output. 
// result takes value of index 0 and current takes index 1 then current moves to next index value
let num=[1,2,3,4,5,6,7,8,9,10];
let calcSum=num.reduce((result,current)=>{
    return result+current;
}) 
console.log(calcSum);
let max=num.reduce((max, current)=>{
    return max>current?max:current;
})
console.log(max);
}
// {
// //Practice
// let marks=[67,98,34,65,49,100,30,46,64,23,91,89,90,16,67];
// let toppers=marks.filter((i)=>{
//     return i>=90;
// })
// console.log(toppers);

// let n=prompt("Enter a natural number:");
// let arr=[];
// for(let i=1;i<=n;i++){
//     arr.push(i);        //arr[i-1]=i;
// }
// console.log(arr);

// let sum=arr.reduce((x,y)=>{
//     return x+y;
// })
// console.log("Sum:", sum);

// let product=arr.reduce((x,y)=>{
//     return x*y;
// })
// console.log("product:", product);
// }


function addition(a=0,b=0)          //0 is the deafult value so it uses a=0 b=0 when no arguments are given 
{
    console.log(a+b);
};
addition(99,99);                //arguments are given so parameter are overidden 
addition();                     //arguments are not given so default parameters are used


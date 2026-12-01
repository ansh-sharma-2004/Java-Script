/*
//Loops

//for 
console.log('For Loop');
for (let i=0; i<5; i++){
    console.log('Hello', i);
}

//odd numbers
console.log('Odd Numbers');
for (let i=0; i<10; i++){
    if (i%2==1) console.log(i);
}

//while loop
console.log('While Loop');
let i=1;
while (i<=5){
    console.log(i);
    i++;
}

//do while loop
console.log('Do While Loop');
i=1;
do{
    console.log(i);
    i++;
}
while(i<=5);

//Break
console.log('Break');
for(i=1; i<=5; i++){
    if (i == 4) {
        break
    }
    console.log(i);
}

//Continue - current iteration is skipped
console.log('Continue');

for(i=1; i<=5; i++){
    if (i == 4) {
        continue
    }
    console.log(i);
}

//Conditional Statements
//If, Else, Else If
console.log('Conditional Statements');
if(true){
    console.log('True');
}
if (false) {
    console.log('False');
}

let age=50;
let country="India";
if(age>=18 && country=='India'){
    console.log("You can vote");
}
else if(age==100){
    console.log("OLD");
}
else{
    console.log('You cant vote');
}

//Switch Case
console.log("Switch Case");
//calculator
let a=40;
let b=0;
let op="/";
switch (op){
    case "+":
        console.log(a+b);
        break;
    case "-":
        console.log(a-b);
        break;
    case "*":
        console.log(a*b);
        break;
    case "/":
        if (b==0){
            console.log("Denominator cant be zero");
        }
        else{
        console.log(a/b);
        }
        break;
    default:
        console.log("error");
        break;
}

//ternary operator
//(condition)?value_if_true:value_if_false

console.log('Ternary Operator');
age=18;
(age>=18)   ?   console.log("You can vote")     :   console.log("No voting for you");

//Or

age=15;
let message= (age>=18)?"You can vote":"No voting for you";
console.log(message);
*/

/*Q1 Write a program that prints:
"Positive" if number > 0
"Negative" if number < 0
"Zero" if number == 0

let n=-5;
if (n>0){
    message="positive";
}
else if(n==0){
    message="zero";
}
else {
    message="negative";
}
console.log(message);

//number is odd or even

n = 17;
if (n!=0){
    message= (n%2==1)? 'odd':'even';
}
else{
    message="error, n cannot be zero";
}
console.log(message);


//Number is divisible by both 3 and 5
n=17;
if(n!=0){
    message=(n%3==0 && n%5==0)?"FizzBuzz":"Nope";
}
else{
    message="error, n cannot be zero";
}
console.log(message);

//Largest of 3 numbers
a = 10;
b = 20;
c = 30;
if(a>b){
    if(a>c){
        largest=a;
    }
    else{
        largest=c;
    }
}
else{
    if(b>c){
        largest=b;
    }
    else{
        largest=c;
    }
}
console.log("Largest Number: ",largest);

if(a>b && a>c){
    largest=a;
}
else if(b>c && b>a){
    largest=b;
}
else{
    largest=c;
}
console.log("Largest Number: ",largest);

//Level 2
console.log("Level 2");

marks = 83;
if(marks>=90){
    grade="A";
}   
else if(marks>=80 && marks<=89){
    grade="B";
}
else if(marks>=70 && marks<=79){
    grade="C";
}
else if(marks>=60 && marks<=69){
    grade="D";
}
else if(marks<60){
    grade="F";
}
else{
    grade="Absent";
}
console.log("Grade:",grade);
//How to do this in switch case?

//Triangle Validity
a = 60;
b = 60;
c = 60;
message=(a+b+c==180)?"Valid Triangle":"Invalid Triangle";
console.log(message);

//Leap Year
let year = 2000;
if(year%4==0 && year%100==0){
    if(year%400==0){
        leap="It's a Leap Year";
    }
    else{
        leap="It's not a Leap Year";
    }
}
else{
    leap="It's not a Leap Year";
}
console.log(leap);

//Calculator
a=40;
b=6;
op="%";
switch (op){
    case "+":
        console.log(a+b);
        break;
    case "-":
        console.log(a-b);
        break;
    case "*":
        console.log(a*b);
        break;
    case "/":
        if (b==0){
            console.log("Denominator cant be zero");
        }
        else{
        console.log(a/b);
        }
        break;
    case "%":
        if (b==0){
            console.log("Denominator cant be zero");
        }
        else{
        console.log(a%b);
        }
        break;
    default:
        console.log("Invalid Operator");
        break;
}

//Day Finder
let dayNumber = 4;
switch(dayNumber){
    case 1:
        day="Monday";
        break;
    case 2:
        day="Tuesday";
        break;
    case 3:
        day="Wednesday";
        break;
    case 4:
        day="Thursday";
        break;
    case 5:
        day="Friday";
        break;
    case 6:
        day="Saturday";
        break;
    case 7:
        day="Sunday";
        break;
    default:
        day="D Day/Invalid Day";
        break;
}
console.log("Today is", day);

//Level 4
console.log("Level 4");

//Entry Guard
let age = 19;
let hasID = true;
if(age>=18){
    if(hasID){
        entry="Allowed";
    }
    else{
        entry="Bring Id to enter";
    }
}
else {
    entry="Too young";
}
console.log(entry);

//Method 2 
if(age>=18 && hasID){
    entry="Allowed";
}
else if(age>=18 && !hasID){
    entry="Bring ID";
}
else{
    entry="Too Young";
}
console.log(entry);


//Login System

let username = "admin";     //Actual Username
let password = "1234";      //Actual Password
let inputUsername="admin";
let inputPassword="1234";

if(inputUsername==username){
    if(inputPassword==password){
        message="Login success";
    }
    else{
        message="Wrong password";
    }
}
else{
    message="User does not exist";
}

console.log(message);


//Level 5
console.log("Level 5");


let x = 5;

if (x > 3)
    if (x < 10)
        console.log("A");
    else
        console.log("B");
        
*/

//Loops Practice

//1 to 10 
for (i=1; i<=10; i++){
    console.log(i);
}

//reverse 10 to 1

for(i=10; i>0; i--){
    console.log(i);
}

//sum of 1 to 100
let sum=0;
for(i=1;i<=100;i++){
    sum=sum+i;
}
console.log(sum);

//array print

let arr = [5, 10, 15];

for (i of arr){
    console.log(i);
}

arr = [1, 2, 3, 4];
sum = 0;
for (i of arr){
    sum+=i;
}
console.log(sum);

//print even numbers
console.log("Even Numbers");
arr = [1,2,3,4,5,6];
for (i of arr){
    if (i%2==0){
        console.log(i);
    }
}

//count positives
arr = [-2, 5, -1, 10, 0];
let count=0;
for (i of arr){
    if(i>0) //i>=0 if 0 is considered positive
        {
        count+=1;
    } 
}
console.log("Positive Integers:",count);

//find max
arr = [3, 9, 2, 15, 6];
let max=0;
for (i of arr){
    if(i>max){
        max=i;
    }
}
console.log("Max:",max);

//Double values
console.log("Double Values");
arr = [1, 2, 3];
dar=[];
for(i of arr){
    dar.push(i*2);
}
for(i of dar){
    console.log(i);
}

//string length
console.log("String Length");

arr=["hi", "hello", "yo"];
strlen=[];
for (i of arr){
    strlen.push(i.length)
}
for(i of strlen){
    console.log(i);
}

console.log("Level 3(Filter/Map)");

{
//Filter Even numbers
console.log("Even Numbers");
let arr=[1,2,3,4,5,6];
let even=arr.filter((i)=>{
    return i%2==0;
});
console.log(even);

}

{
//FIlter long words
console.log("Long Words");
let arr=["cat", "elephant", "dog", "tiger"];
let long=arr.filter((i)=>{
    return i.length>3;
})
console.log(long);
}

{
//Extract Names
console.log("Extract Names");
let users = [
  {name: "A", age: 20},
  {name: "B", age: 15},
  {name: "C", age: 25}
];
let adults=users.map((i)=>{
    if(i.age>=18){
        return i.name;
    }
})
console.log(adults);

}

{
console.log("Arrays and Objects");
// Array (list of students)
let students = ["Aman", "Riya", "Kabir"];

// Object (one student)
let student = {
  name: "Aman",
  age: 20,
  marks: 85
};

console.log(students);
console.log(student);
console.log(student.marks);

students.forEach((i)=>{
    console.log(i);
});
}

{
console.log("Array of Objects");
let students = [
  { name: "Aman", age: 20, marks: 85 },
  { name: "Riya", age: 21, marks: 92 },
  { name: "Kabir", age: 19, marks: 78 }
];

students.forEach((i)=>{
    console.log(i.marks, i.name);
})

let toppers=students.filter((i)=>{
    return i.age>18
})
console.log(toppers);

let result=students.map((i)=>{
    return i.marks
}) 
console.log(result);

let chain= students
.filter((i)=> {
    return i.marks>80;
})
.map((i)=>{
    return i.name;
})
console.log(chain);
}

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

}


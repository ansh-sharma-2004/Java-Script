const num1 = 100;
console.log(num1);

const num2 = new Number(100);   //makes sure num2 is of Number type
console.log(num2);

console.log(num2.toString().length);   //chain string methods after its been converted
console.log(num2.toString().charAt('1')); 
console.log(num2.toFixed('2'));     //Gives 2 numbers aafter decimal point, used in e commerce sites

const num3 = 69.520;
console.log(num3.toPrecision(2));       //gives 70 as it rounds up

const num4 = 1000000;
console.log(num4.toLocaleString());

console.log(Math);

console.log(Math.min(8, 9, 4, 2, 5));
console.log(Math.max(8, 9, 4, 2, 5));

console.log(Math.floor(Math.random()*10) + 1);    //gives value between 0 and 10 but we add 1 to avoid value of 0  

const min = 10;
const max = 20;
// Generates a random integer between min and max (inclusive)
console.log(Math.floor(Math.random()*(max - min +1 ) + min));    //max-min gives the range of the random of the random ie 0-10
//+1 is used to never get 0, + min is used to increase the range of the random, 0-10 -> 10-20  
 
//Dates 
let myDate = new Date()
console.log(myDate);
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toJSON());
console.log(myDate.toString());
console.log(myDate.toTimeString());
console.log(myDate.toUTCString());
console.log(myDate.toLocaleString());
console.log(typeof(myDate));

let newDate = new Date("1000-4-1");     //ddmmyyyy doesnt work 
console.log(newDate);


let myTime = Date.now();           //gives milliseconds passed from 1970 till now
console.log(myTime);
console.log(myDate.getTime());
console.log(Math.floor(Date.now()/1000));       //converts into seconds without decimals, use floor or round, not ceiling

let date1 = newDate.toLocaleString();







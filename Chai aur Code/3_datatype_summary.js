// Primtive Data type

// 7 types: String, Number, Boolean, null, undefined, Symbol, BigInt

const str = "Abc";
const n = 99;
const m = 99.99;
const isPresent = true;
const temp = null;
let answer;

let id_1 = Symbol("abc");
let id_2 = Symbol("abc");
console.log(id_1 === id_2);     //Symbol returns a unique symbol so its not equal even if the arguments were same

let bigNumber = 455345452n;     // adding n makes it big int 

// Reference Data type or Non Primitive Data type
//references are allocated in memory 
// Array, Object, Functions 
const arr1 = ["a","b","c", 1, 2, 3];
const obj1 = {
    a: 1,
    b: 2,
    c: "3",
    d: [1,2,3]
};

const func1= function(){
    console.log("Hello World");
}
func1();
function func2(){
    return 2+2;
}
console.log(func2())

//  using typeOf function
//  Primitive Datatypes
// ---------------------------------------------
//        Number =>     number
//        String  =>        string
//        Boolean  =>    boolean
//        null  =>             object
//        undefined  =>  undefined
//        Symbol  =>      symbol
//        BigInt  =>         bigint
// =============================================
//  Non-primitive Datatypes
// ---------------------------------------------
//        Arrays  =>       object
//        Function  =>  function
//        Object  =>       object

console.log("Stack and Heap");
//stack - primitive datatype
let a = 10;
let b = a;              // b gets its own copy of 10 value 
b = 20;                 // 20 overides the 10 in b's value
console.log(a,b);       // a's value stays intact

//heap - non primitive datatype
let user1 =             // variable gets stored in a stack which points to a position in heap
{                   
    name: "abc",        // gets stored in a spot in the heap
    id: 1
}
console.log("user 1 id: ", user1.id);

let user2 = user1;      
// variable gets stored in the stack but points to the position in heap
// the position is the same as object of user1
user2.id = 3;
console.log("user 1 id: ", user1.id);
console.log("user 2 id: ", user2.id);




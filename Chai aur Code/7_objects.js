//singleton is created using constructor not with literal
// Object.create()

//literal 
let sym1 = Symbol("ABCD");
// console.log(sym1, typeof sym1);
let obj1 = {
    name : "abc",
    "full Name" : "abc def",       //all keys are stored as strings in background
    age : 22,
    location : "Delhi",
    isLoggedIn : true,
    salary : undefined,
    raise : null,
    schedule : ["Mon","Tue","Wed","Sat"],
    // sym1 : "EFGH",
    [sym1] : "IJKL"     //need to use [] for symbol datatype
};

// console.log(obj1.name);
// console.log(obj1["name"]);      //different way to access the same thing
// // console.log(obj1.full Name);    //cant access this with obj. method
// console.log(obj1["full Name"]);     //need to use this method to access the value
// console.log(obj1.sym1, typeof obj1.sym1);
// console.log(obj1[sym1], typeof obj1[sym1]);     // he didnt show typeof of this

obj1.location = "Gurgaon";
// Object.freeze(obj1);        //prevents changes
obj1.location = "Noida";
// console.log(obj1);

//adding a function in the object, functions are treated as variables
obj1.greeting = function(){
    console.log("Hello");
    return "Hello"
};
// console.log(obj1);
// console.log(obj1.greeting);     //prints function
// console.log(obj1.greeting());   //prints the value returned from the function which is nothing
//this would work if function returns something

obj1.greeting2 = function(){
    console.log(`Hello ${this.name}, ${this["full Name"]}, welcome back`); 
    //this accesses the data inside the object
}

// console.log(obj1);
// console.log(obj1.greeting2);
// obj1.greeting2();


let obj2 = {
    credential: {
        username:{
            firstname: "ABCD",
            lastname: "EFGH"
        },
        password: "1234" 
    },
    image: "abcd.jpg"
}
console.log(obj2.credential.username.firstname);
//nested objects are accesses by chaining . methods

let obj3 = {1: "a", 2: "b"};
let obj4 = {3: "a", 4: "b"};
let obj5 = {5: "a", 6: "b"};
let obj6 = Object.assign({}, obj3, obj4, obj5);
//{} is the target and anything after that is the source that is copied from
//its not mandatory but the other way means all the values of obj4 and obj5
//is copied into obj3 instead of a new empty object
console.log(obj6);

let obj7 = {...obj3, ...obj4, ...obj5}; //spreads the individual key value pairs, most used
console.log(obj7);

let users = [
    {
        name: "ABCD"
    },
    {
        name: "ABCD"
    },
    {
        name: "ABCD"
    },
    {
        name: "ABCD"
    },
    {
        name: "ABCD"
    },
];
console.log(users[0]);
//used to access objects in array, similar to accessing databases

//these return arrays
console.log(Object.keys(obj7));
console.log(Object.values(obj7));
console.log(Object.entries(obj7));

console.log(obj7.hasOwnProperty("7"));

//destructuring

const course = {
    courseName: "JS",
    coursePrice: 999,
    courseInstructor: "ABC"
}

//console.log(course.courseInstructor);  //valid syntax

const {courseInstructor, courseName, coursePrice } = course;    //widely used syntax

console.log(courseInstructor, courseName);      //direct usage

const {courseInstructor: instructor} = course;      //assign different names
console.log(instructor);


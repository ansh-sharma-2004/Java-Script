// let user={
//     username:"ABCD",
//     price:999,

//     message: function welcome(){
//         console.log(`${this.username} , welcome to this page`);
//         console.log(this);
//     }
// }
// user.message();
// console.log(this);
// user.username="SAM";
// user.message();

function func(){
    let name="ABCD";
    return console.log(this.name);
}
func();
console.log(func);

const arrow=()=>{
    let name="ABCD";
    return console.log(this.name);
}
arrow();
console.log(arrow);

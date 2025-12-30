// Primitive

// 7 types: String, Number, Boolean, null, unefined, Symbol, BigInt

const score = 100
const score1 = 100.3
const isLoggedIn = false
const temp = null
let userEmail;

const id = Symbol('123');
const id2 = Symbol('123');
console.log(id === id2); // true

const bigNumber = 21784692831729847n

// Reference or Non Primitive

// Array, Objects, Functions

const heros = ["Ironman", "Superman", "Shaktimaan"];

let myObj = {
    name : "Priya",
    age : 25
}

const myFunction = function(){
    console.log("Hello World");
}

// ***********************************************************************************

// Stack (Primitiive) , Heap (Non Primitive)

let myYoutubename =  "blabla"

let anotherName = myYoutubename;
anotherName = "blablabla"

console.log(myYoutubename);
console.log(anotherName);

let userOne = {
    email: "user@gmail.com",
    username: "user"
}

let userTwo = userOne;

userTwo.email = "user2.email.com";

console.log(userOne.email);
console.log(userTwo.email);

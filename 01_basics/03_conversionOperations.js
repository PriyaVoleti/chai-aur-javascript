let score = "33"

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);

/*
A pure number gets converted properly.
Something like 33bjs gives NaN.
true gives 1, false gives 0.
*/

let isLoggedIn = 0
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn);

/*
1 gives true, 0 gives false
"" gives false, "abc" gives true
*/

let someNumber = 33
let stringNumber = String(someNumber);
console.log(typeof stringNumber);
console.log(stringNumber);

// *************** Operations ****************

let value = 3
let negValue = -value;
console.log(negValue);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**3);
console.log(2/3);
console.log(2%3);

let str1 = "hello"
let str2 = "world"
let str3 = str1 + str2
console.log(str3); // helloworld

console.log("1" + 2);  //12
console.log(1 + "2");  //12
console.log("1" + 2 + 2); //122
console.log( 1 + 2 + "1"); //31

let gameCounter = 100;
++gameCounter;
console.log(gameCounter);
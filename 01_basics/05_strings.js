const name = "Priya"
const repoCount = 50

console.log(name + repoCount);

console.log(`Hello World, I'm ${name} and my repo count is ${repoCount}`);

const gameName = new String('Game bla bla');

console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(1));
console.log(gameName.indexOf('m'));

const newString = gameName.substring(0,4);
console.log(newString);

const anotherString = gameName.slice(-11,4);
console.log(anotherString);

console.log(gameName.split(' '));
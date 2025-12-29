console.log(2 > 1);
console.log(2 >= 1);
console.log(2 < 1);
console.log(2 <= 1);
console.log(2 == 1);
console.log(2 != 1);

console.log("2" > 1); // automatically converts, but not a good practice to compare different datatypes

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true
// This is because, equality and comparision operators work differently. The comparision operator converts null to a number, making it a 0.


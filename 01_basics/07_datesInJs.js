let myDate = new Date();
console.log(myDate); // 2026-01-10T08:00:12.569Z
console.log(myDate.toString()); // Sat Jan 10 2026 13:30:12 GMT+0530 (India Standard Time)
console.log(myDate.toDateString()); // Sat Jan 10 2026
console.log(myDate.toLocaleString()); // 10/1/2026, 1:30:12 pm
console.log(typeof myDate); // object

let myCreatedDate = new Date(2023, 0, 23)
let myCreatedDate1 = new Date(2023, 0, 23, 5, 3)
let myCreatedDate2 = new Date("2023-01-14")
let myCreatedDate3 = new Date("01-14-2023")
console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now();
console.log(myTimeStamp);
console.log(Math.floor(myTimeStamp/1000)); // in seconds

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `

newDate.toLocaleString('default', {
    weekday: "long",
    
})

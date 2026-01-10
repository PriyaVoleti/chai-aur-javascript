//var c = 300
let a = 300
if (true) {
    let a = 10    // these variables' scope is only inside this if block, if you use var, it will be accessible outside also, which should not happen. Avoid var.
    const b = 20
    console.log("INNER: ", a);
    
}



console.log(a);
console.log(b); // should throw an error
console.log(c);


function one(){
    const username = "priya"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    console.log(website); // should throw an error

     two()

}

one()

if (true) {
    const username = "priya"
    if (username === "priya") {
        const website = " youtube"
        console.log(username + website);
    }
    console.log(website);
}

console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}



addTwo(5)
const addTwo = function(num){
    return num + 2
}
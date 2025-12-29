const accountId = 13783246
let accountEmail = "abc@gmail.com"
var accountPassword = "2321"
accountCity= "Pune" // not recommended
let sccountState; // at this stage, value is undefined

// accountId = 2  // not allowed

accountEmail = "bca@gmail.com"
accountPassword = "278436"
accountCity = "Bengaluru"

console.log(accountId);

/*
Prefer not to use var to avoid block and functional scope related issues
*/
console.table([accountId, accountEmail, accountPassword, accountCity]);
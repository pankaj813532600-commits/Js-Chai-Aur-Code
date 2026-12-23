const isUserLoggedIn = true
if(isUserLoggedIn){
    //Execute this code if condition is true
    console.log("Executed")
} else{
    console.log("Execution Failed")
}

const score = 200
if(score>100){
    const power = "fly"
    console.log(`User power: ${power}`)
}
// console.log(`User power: ${power}`)       //Power is not defined


//One hand Notation
const balance = 1000
if(balance>500) console.log("test")


//Nesting
if(balance<500){
    console.log("Less than 500")
} else if(balance<750){
    console.log("Less than 750")
} else if(balance<900){
    console.log("Less than 900");
} else{
    console.log("Less than 1200");
}


const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(userLoggedIn && debitCard){
    console.log("Allow for buy courses")
}

if(loggedInFromEmail || loggedInFromGoogle){
    console.log("User Logged In")
}
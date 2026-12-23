const email = "tansh@meta.ai"

if(email){
    console.log("Got user email")
} else {
    console.log("Dont have user email")
}

// falsy values:
//     false, 0, -0, BigInt0n, "", null, undefined, NaN,
// Truthy values:
//     All expect falsy values like "0", "false", " ", [], {}, funtion(){} 

const emptyObject = {}
if(Object.keys(emptyObject).length === 0){
    console.log("Object is empty")
}
console.log(false==0)
console.log(false=='')
console.log(''==0)

//Nullish Operator
let val1;
// val1 = 5 ?? 10
// val1 = null ?? 10
val1 = undefined ?? 15
console.log(val1)

//Ternary Operator => condition ? true : false
const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")
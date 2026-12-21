const score = 100;
const scoreValue = 100.3;

const isLoggedIn = false;
const outTemp = null;
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(typeof id)
console.log(id===anotherId)

const bigNum = 46639n
console.log(typeof bigNum)

//Array 
const heros = ['shaktiman','naagraaj','doga']

//Objects
let myObj = {
    name : "Pankaj",
    age : 21
}

//Function
const myFunction = function(){
    console.log("Hello World");
}

console.log(typeof myFunction)
console.log(typeof myObj)
console.log(typeof heros)

//===============Memory=============
//Stack => Primitive rypes
//heap => Non-Primitive type


let ytName = "Tansh Choudhary"
let anotherName = ytName
anotherName = "Pankaj Choudhary"
console.log(ytName)
console.log(anotherName)

let userOne = {
    email : "user1@gmail.com",
    upi : "user1@ybl"
}

let userTwo = userOne;

userTwo.email = "Tansh@gmail.com"

console.log(userOne.email)
console.log(userTwo.email)     //Both gives output as "Tansh@gmail.com"





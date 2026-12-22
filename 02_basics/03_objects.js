const mySym = Symbol("key1")

const JsUser = {
    name : "Pankaj",
    // [mySym] = "mykey1",    //Using symbol as a key in object
    age : 18,
    lcoation : "Jaipur",
    email : "pankaj@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday","Saturday"]
}

console.log(JsUser.email)
console.log(JsUser['email'])

JsUser.email = "tansh@google.com"
// Object.freeze(JsUser)
JsUser.email = "nirmal@google.com"
console.log(JsUser.email)

JsUser.greeting = function(){
    console.log("Hello JS User")
}

JsUser.greetingTwo = function(){
    console.log(`Hello ${this.name}, welcome to JS`)
}

console.log(JsUser.greeting)
console.log(JsUser.greeting())

console.log(JsUser.greetingTwo)
console.log(JsUser.greetingTwo())
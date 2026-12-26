const user = {
    username : "Tansh",
    loginCount : 8,
    signedIn : true,
    
    getUserDetails : function(){
        // console.log("Got User Details from DATABASE")
        console.log(`Username: ${this.username}`)
        console.log(this)
    }

}
console.log(user.username)
console.log(user.getUserDetails())
console.log(this)

function User(username, loginCount, signedIn){
    this.username = username
    this.loginCount = loginCount
    this.signedIn = signedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`)
    }

    // return this
}

const user1 = new User("tansh",1,true)
console.log(user1.greeting())
const user2 = new User("Pankaj",11,false)
console.log(user2)
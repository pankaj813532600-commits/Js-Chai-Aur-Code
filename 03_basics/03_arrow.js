const user = {
    username : "tansh",
    price : 999,
    welcomeMsg : function(){
        console.log(`${this.username}, Welcome`)
    }
}
user.welcomeMsg()

// function chai(){
//     console.log(this)
// }
// chai()

function chai(){
    let username = "tansh"
    console.log(this.username)
}
chai()

const chai1 = () => {
    let name = "chai1"
    console.log(`Function name is ${this.name}`)
}
chai1()
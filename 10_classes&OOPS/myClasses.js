// class User{
//     constructor(username,email,pass){
//         this.username = username 
//         this.email = email 
//         this.pass = pass
//     }

//     encryptPass(){
//         return `${this.pass}abc`
//     }

//     changeUsername(){
//         return `${this.username.toUpperCase()}`
//     }
// }

// const tansh = new User('Tansh','tansh@google.com',123)
// console.log(tansh.encryptPass())
// console.log(tansh.changeUsername())
// console.log(tansh)


//Behind the scene
function User(username,email,pass){
    this.username = username 
    this.email = email 
    this.pass = pass
}

User.prototype.encryptPass = function(){
    return `${this.pass}abc`
}

User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}

const pankaj = new User('Pankaj','pankaj@google.com',678)
console.log(pankaj)
console.log(pankaj.encryptPass())
console.log(pankaj.changeUsername())
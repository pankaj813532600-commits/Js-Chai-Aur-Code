function setUsername(username){
    //complex db calls
    this.username = username 
    console.log('called')
}

function createUser(username,email,pass){
    // setUsername(username)   //call ho hi nhi rha hai
    setUsername.call(this,username)  //ab call hua hai
    this.email = email
    this.pass = pass 
}

const tansh = new createUser('Tansh','tansh@google.com',123)
console.log(tansh)
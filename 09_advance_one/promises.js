const promise1 = new Promise(function(resolve,reject){
    // Do async tasks 
    setTimeout(function(){
        console.log("Async task is complete")
        resolve()
    },1000)
})
// console.log(promise1)

promise1.then(function(){
    console.log("Promise consumed")
})

//All this without saving promise in a variable
new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task2")
        resolve()
    },1000)
}).then(function(){
    console.log("Async task2 resolved")
})

const promisethree = new Promise(function(resolve,reject){
    setTimeout(function(){
        // console.log("DB CONNECTED")
        resolve({username:"Tansh",email:"tansh@google.com"})
    },1000)
})

promisethree.then(function(user){
    console.log(user)
})



const promisefour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username:"tansh",password:"123abc"})
        } else {
            reject("ERROR: Something went wrong")      //gives error
        }
    },1000)
})

promisefour.then((user) => {
    console.log(user)
    return user.username
}).then((username) => {
    console.log(username)
}).catch(function(error){
    console.log(error)
}).finally(() => {
    console.log("The promise is either resolved or rejected")
})

const promisefive = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username:"javascript",password:"123"})
        } else {
            reject("ERROR: JS went wrong")      //gives error
        }
    },1000)
})

// async function consumePromiseFive(){
//     const response = await promisefive
//     console.log(response)
// }

async function consumePromiseFive(){
    try {
        const response = await promisefive
        console.log(response)
    } catch (error) {
        console.log(error)
    }
}
consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         // console.log(response)
//         const data = await response.json()    //response ko jsonify hone me bhi time lgta h
//         console.log(data)
//     } catch (error) {
//         console.log(`Error is ${error}`)
//     }
// }
// getAllUsers()


//writing upper function in .then() and .catch()
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
}).then((data) => console.log(data))
.catch((error) => console.log(error))
function addTwoNumbers(n1,n2){
    // console.log(n1+n2)
    return n1+n2;
}

const result = addTwoNumbers(3,4)
console.log(result);

function loginMsg(username="Sam"){
    if(username === undefined){
        console.log("Please enter username")
        return
    }
    return `${username} just logged in`
}
console.log(loginMsg());

function calculationCartPrice(...n1){
    return n1
}
console.log(calculationCartPrice(200,400,500,2000)) //=> [200,400,500,2000]

//Functions with objects
const user = {
    username : "Tansh",
    price : 199
}

function handleObj(anyObj){
    console.log(`Username is ${anyObj.username} and price of book is ${anyObj.price}`)
}
handleObj(user)
handleObj({
    username : "Pankaj",
    price : 299
})
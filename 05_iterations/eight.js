//Reduce method
const myNums = [1,2,3]
const myTotal = myNums.reduce(function (acc, currval){
    console.log(`Acc value: ${acc} and Current value: ${currval}`)
    return acc + currval
},0)
console.log(myTotal)

//Using arrow function
const myTotal1 = myNums.reduce( (acc, currval) => acc+currval, 0)
console.log(myTotal1)
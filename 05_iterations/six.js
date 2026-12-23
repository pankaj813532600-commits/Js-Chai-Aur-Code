const coding = ["java","js","python","ruby"]

// const values = coding.forEach((item) => {
//     return item
// })
// console.log(values)

//forEach doesnt return anything

const mynums = [1,2,3,4,5,6,7,8,9,10]
// let newNums = mynums.filter( (num) =>  num > 4)
let newNums = mynums.filter((num) => {
    return num>4
})
console.log(newNums)

const newNums1 = []
mynums.forEach((num) => {
    if (num > 4){
        newNums1.push(num)
    }
})
console.log(newNums1)
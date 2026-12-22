const tinderUser = new Object()      //This is a singelton object

tinderUser.id = "123abc"
tinderUser.name = "Sam"
tinderUser.isLoggedIn = false 
console.log(tinderUser)

const regularUser = {
    email : "some@gmail.com",
    fullname : {
        firstname : "Pankaj",
        lastname : "Choudhary"
    }
}

// console.log(regularUser.fullname.firstname)

//Merging of Objects
const obj1 = {1:"a",2:"b"}
const obj2 = {3:"a",4:"b"}

// const obj3 = {obj1,obj2}
// console.log(obj3)

// const obj3 = Object.assign({},obj1,obj2)
// console.log(obj3)

const obj3 = {...obj1,...obj2}
console.log(obj3)

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))

console.log(tinderUser.hasOwnProperty('isLoggedIn'))
console.log(tinderUser.hasOwnProperty('isLogged'))

//Destructuring of objects

const course = {
    coursename : "js in hindi",
    price : "999",
    courseInstructor : "hitesh"
}
//course.courseInstructor => hitesh

const {courseInstructor} = course
console.log(courseInstructor);

const {price:amount} = course
console.log(amount);

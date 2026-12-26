let myName = "Tansh     "

// console.log(myName.trueLength)

const myHeros = ['thor','spiderman']

let heropower = {
    thor : 'hammer',
    spiderman : 'sling',

    getSpiderPower : function(){
        console.log(`Spidy power is ${this.spiderman}`)
    }
}

Object.prototype.tansh = function(){
    console.log('Tansh is present in all object')
}      //We made tansh as default property of object(so it can be used in array, function and strings)


Array.prototype.heyTansh = function(){
    console.log("Tansh hello from array")
}

// heropower.tansh()
myHeros.tansh()
myHeros.heyTansh()
// heropower.heyTansh()   //will give error cause we defined heyTansh only for array not for object


//Inheritence

const User = {
    name : 'Tansh',
    email : 'tansh@google.com'
}

const Teacher = {
    makeVideo : true
}

const TeachingSupport = {
    isAvailable : false
}

const TASupport = {
    makeAssignment : "JS",
    fullTime : true,
    __proto__ : TeachingSupport      //it will borrow all the property of TeachingSupport
}

Teacher.__proto__ = User    //we can define it outside also(Teacher will access all the properties of User)


//Modern Syntax
Object.setPrototypeOf(TeachingSupport,Teacher)        //classicly sets __proto__(TeachingSupport will access all the properties of Teacher)

let anotherUserName = "Pankaj                 "
String.prototype.trueLength = function(name){
    console.log(this)
    console.log(`True length is ${this.trim().length}`)
}

anotherUserName.trueLength()
"welcome back           ".trueLength()

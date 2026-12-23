const myObj = {
    js : "javascript",
    cpp : "c++",
    rb : "ruby",
    swift : "swift by apple"
}

//Use for-in loop to iterate over object
for (const key in myObj) {
    console.log(key+" : "+myObj[key])
}


//for-in loop in array
const programming = ['js','python','java','c++']
for (const key in programming) {
    console.log(programming[key])
}
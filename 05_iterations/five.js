//for-each loop
const coding = ['js','ruby','python','java','html']


coding.forEach(
    function (elem){
        console.log(elem)
    }
);
//Both are same("Callback function doesnt have names")
coding.forEach(elem=>{
    console.log(elem)
})

//For-each has access to element, index and the array itself
coding.forEach((elem,index,arr) => {
    console.log(elem,index,arr)
})



const myCoding = [
    {
        languageName : "javascript",
        languageFileName : "js"
    },
    {
        languageName : "java",
        languageFileName : "java"
    },
    {
        languageName : "python",
        languageFileName : "py"
    }
]
myCoding.forEach((elem)=>{
    console.log(elem.languageName)
    // console.log(elem.languageFileName)
})
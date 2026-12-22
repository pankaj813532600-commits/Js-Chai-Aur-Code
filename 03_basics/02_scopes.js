let a = 300
if(true){
    let a = 100
    const b = 20
    console.log(a)
    console.log(b)
}
console.log(a)


//Nested Scope

function one(){
    const username = "tansh"

    function two(){
        const website = "youtube"
        console.log(username)
    }
    // console.log(website)
    two()
}
one()

if(true){
    const username = "tansh"
    if(username){
        const website = "youtube"
        console.log(username+" "+website)
    }
    // console.log(website)    //Leads to error
}
// console.log(username)   //Leads to error
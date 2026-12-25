//Generate a random color

const randomColor = function(){
    const hex = "0123456789ABCDEF"
    let color = '#'
    for (let index = 0; index < 6; index++) {
        color += hex[Math.floor(Math.random()*16)]
    }
    console.log(color)
    return color
}
// console.log(randomColor())

let intervalId; 

const startChangingColor = function(){

    if(!intervalId){
        intervalId = setInterval(changeBgColor,1000);
    }

    function changeBgColor(){
        document.body.style.backgroundColor = randomColor()
        console.log('color changed')
    }

};

const stopChangingColor = function(){
    clearInterval(intervalId)
    intervalId = null      //derefernce of variable
    console.log('Color changing stopped')
}

document.querySelector('#start').addEventListener('click',startChangingColor)

document.querySelector('#stop').addEventListener('click',stopChangingColor)

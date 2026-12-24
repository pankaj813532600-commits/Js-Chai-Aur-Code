const time = document.getElementById('clock')
// console.log(time)



//setInvterval Method
setInterval(function () {
    let date = new Date()
    // console.log(date.toLocaleTimeString())
    time.innerHTML = date.toLocaleTimeString()
    // console.log(date)
}, 1000)     //This method runs every second
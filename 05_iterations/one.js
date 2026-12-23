//for loop
for (let index = 0; index < 10; index++) {
    console.log(index)
}

for (let i = 0; i <= 10; i++) {
    console.log(`Outer loop value: ${i}`)
    for (let j = 0; j <= 10; j++) {
        console.log(`Inner loop value: ${j} and outer loop value: ${i}`)
    }
}

//Looping on array
let arr = ["flash","batman","superman"]
for (let i = 0; i < arr.length; i++) {
    const element = arr[i];
    console.log(element)
}


//break 
for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log("Detected 5")
        break 
    }
    console.log(`Value of i: ${index}`)
}

//Continue
for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        // console.log("Detected 5")
        continue 
    }
    console.log(`Value of i: ${index}`)
}
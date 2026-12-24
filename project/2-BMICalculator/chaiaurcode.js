const form = document.querySelector('form')

// const height = parseInt(document.querySelector("#height").value)
// console.log(height)
// This will give us empty value cause its not submitted till now 

form.addEventListener('submit',function(event){
    event.preventDefault()
    // console.log(event)

    const height = parseInt(document.querySelector("#height").value)
    const weight = parseInt(document.querySelector("#weight").value)
    const result = document.querySelector("#result")
    // console.log(`Height: ${height}`)
    // console.log(`Weight: ${weight}`)

    if(height === '' || height < 0 || isNaN(height)){
        result.innerHTML = 'Please give a valid height'
    } else if(weight === '' || weight < 0 || isNaN(weight)){
        result.innerHTML = 'Please give a valid weight'
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        result.innerHTML = `The BMI is ${bmi}`
    }
})
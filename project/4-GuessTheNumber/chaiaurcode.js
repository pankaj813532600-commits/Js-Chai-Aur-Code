let random = Math.floor((Math.random()*100)+1)    //Generationg a random number
console.log(random)

const submit = document.querySelector('#subt')
const guessField = document.querySelector('#guessField')
const previous = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHigh = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')

const p = document.createElement('p')
// console.log(p)

let prev_guess = []
let numGuess = 1
let playgame = true 

if(playgame){
    submit.addEventListener('click',function(event){
        event.preventDefault()
        const guess = parseInt(guessField.value)
        console.log(guess)
        validateGuess(guess)
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter a valid number')
    } else if (guess < 1){
        alert('Please enter a number more than 1')
    } else if (guess > 100){
        alert('Please enter a number less than 100')
    } else {
        prev_guess.push(guess)
        if(numGuess === 11){
            displayGuess(guess)
            displayMessage(`Random number was ${random}`)
            endGame()
        } else {
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === random){
        displayMessage(`You guessed it right`)
        endGame()
    } else if (guess < random){
        displayMessage(`Number is too low`)
    } else if (guess > random) {
        displayMessage(`Number is too high`)
    }
}

function displayGuess(guess){
    guessField.value = ''
    previous.innerHTML += `${guess} `
    numGuess++
    remaining.innerHTML = `${11 - numGuess}`
}

function displayMessage(msg){
    lowOrHigh.innerHTML = `<h2>${msg}</h2>`
}

function newGame(){
    const newGameButton = document.querySelector('#newGame')
    newGameButton.addEventListener('click',function (event){
        random = Math.floor((Math.random()*100)+1)
        previous.innerHTML = ''
        numGuess = 1
        guessField.innerHTML = ''
        remaining.innerHTML = `${11 - numGuess}`
        guessField.removeAttribute('disabled')
        startOver.removeChild(p)

        playgame = true 
    })
}

function endGame(){
    guessField.value = ''
    guessField.setAttribute('disabled','')    //always in key value pair 
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`
    startOver.appendChild(p)
    playgame = false
    newGame()
}
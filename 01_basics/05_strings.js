//String Interpolation 
let name = "Tansh"
let repocount = "50"
console.log(`Hii, My name is ${name} and my repo count is ${repocount}`)

const gameName = new String('Tanshchoudhary');
console.log(gameName[0])
console.log(gameName.__proto__)
console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(2))
console.log(gameName.indexOf('h'))

const newStr = gameName.substring(0,4)
console.log(newStr)
const anotherStr = gameName.slice(-12,8)
console.log(anotherStr)

const str1 = "       tansh           "
console.log(str1.trim())

const url = 'https://tansh.com/tansh%20choudhary'
console.log(url.replace('%20','-'))
console.log(url.includes('chan'))

const str2 = 'tansh-choudhary-7729'
console.log(str2.split('-'))
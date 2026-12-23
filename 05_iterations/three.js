//for-of loop
const arr = [1,2,3,4,5]
for (const elem of arr) {
    console.log(elem)
}

const str = "Hello Tansh welcome to google"
for (const word of str) {
    console.log(word)
}


//Maps
const map = new Map()
map.set('IN','India')
map.set('US','Unites States of America')
map.set('Fr','France')
// console.log(map)

//for-of loop on map
for (const [key,value] of map) {
    console.log(key+':'+value);  
}

const myObj = {
    game1 : "NFS",
    game2 : "Spiderman"
}
for (const key of myObj) {
    console.log(key)
}
const marvel_heros = ["thor","ironman","spiderman"]
const dc_heros = ["superman","flash","batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros)

let all_heros = marvel_heros.concat(dc_heros)
console.log(all_heros)

const new_heros = [...marvel_heros,...dc_heros]
console.log(new_heros)

const another_arr = [1,2,3,[4,5,6],[6,7,[4,5]]]

const real_arr = another_arr.flat(Infinity)
console.log(real_arr)
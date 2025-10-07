// function removeEven(arr){

//     arr = [1, 2, 4, 5, 10, 6, 3]
//     let filter = arr.filter(num => num % 2 !== 0)

//     console.log(filter)
// }

// console.log(removeEven())

// let num = [1, 1, 2, 3, 4, 4, 4, 5]

// let uniqueNumbers = [new Set(num)]
// console.log(uniqueNumbers)

// let check = new Set([1, 2, 3, 4, 5])

// for(let i = 1; i <= 6; i++){
//     console.log(`Does this have ${i}`, check.has(i))
// }

// let arr = [72, 101, 108, 108, 111]

function convertToAscii(arr){
    return arr.map(num => {
        let obj={}
        obj[num.toString()] = String.fromCharCode(num)
        return obj
    })
}

let arr = [72, 101, 108, 108, 111]
console.log(convertToAscii(arr))


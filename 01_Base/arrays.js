// Завдання 1

let array = []

for (let i = 0; i < 20; i++) {
    array[i] = Math.round(Math.random()*100);
}
console.log(array)


// Завдання 2

for (let i = 0; i < array.length; i++) {
    console.log(`[${i+1}] - ${array[i]}`)   
}


// Завдання 3

console.log("\n3) Multiples of '7' :")
for (let i = 0; i < array.length; i++) {
    if (array[i] % 7 == 0)
        console.log(` ${array[i]}`)   
}


// Завдання 4

console.log("\n4) Sorted array (descending)")
let array4 = [...array]
array4.sort((a, b)=>(b-a))
console.log(array4)


// Завдання 5

console.log("\n5) 2 half filled with '0' :")
let array5 = [...array]
let IndexSecHalf = array5.length/2; 
for (let i = IndexSecHalf; i < array5.length; i++) {
    array5[i] = 0
}
console.log(array5)


// Завдання 6

console.log("\n6) Array without first 3 elements :")
let array6 = [...array]
array6.splice(0, 3)
console.log(array6)


// Завдання 7

console.log("\n7) Searching for repeated numbers :")
let array7 = [...array]
for (let i = 0; i < array.length; i++) {
    let elem = array7.shift()
    if (array7.includes(elem))
        console.log(`${elem} повторюється`)   
}


// Завдання 8(два способи)

// 1)
console.log("\n8.1) Array without first and last elements :")

let array8_1 = [...array]
array8_1.pop()
array8_1.shift()
console.log(array8_1)


// 2)
console.log("\n8.2) Array without first and last elements :");

let array8_2 = [];

for (let i = 1; i < array.length - 1; i++) {
    array8_2.push(array[i]);
}
console.log(array8_2);


// Завдання 9

console.log("\n9) Count of even numbers :")
let countEven = 0;
for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 == 0)
        countEven++;  
}
console.log(`Count of even numbers = ${countEven}`)

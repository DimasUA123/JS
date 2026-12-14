// Завдання 1.1

/*
const ThisYear = 2026
let bYear = +prompt("Enter year of birthday : ")
console.log(`Your age = ${ThisYear - bYear}`)    
*/

// Завдання 1.2

/*
let fGB = +prompt("Enter GB on flash-card : ")
console.log(`Your age = ${fGB/0.82}`)   
*/


// Завдання 2.1

/*
let num = +prompt("Enter number between 0 and 9 : ")

switch(num){
    case 0:
        console.log(")")
        break;
    case 1:
        console.log("!")
        break;
    case 2:
        console.log("@")
        break;
    case 3:
        console.log("#")
        break;
    case 4:
        console.log("$")
        break;
    case 5:
        console.log("%")
        break;
    case 6:
        console.log("^")
        break;
    case 7:
        console.log("&")
        break;
    case 8:
        console.log("*")
        break;
    case 9:
        console.log("(")
        break;
    default:
        console.log("Not correct number(")

}
*/

// Завдання 2.2

/*
let year = +prompt("Enter year : ")

if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
    console.log("Рік високосний")
else
    console.log("Рік НЕ високосний")
*/

// Завдання 2.3

/*
let day = +prompt("Enter day : ")
let month = +prompt("Enter month : ")
let year = +prompt("Enter year : ")

if (day >= 1 && day <= 31 && month >= 1 && month <= 12)
    {
    if (day == 31 && month == 12)
        console.log("01.01." + (year + 1))
    else if ((day == 30 && (month == 4 || month == 6 || month == 9 || month == 11)) || (
        day == 31 && (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10)) || (
        day == 28 && month == 2 && (year % 400 != 0 && (year % 4 != 0 || year % 100 == 0))) || (      // Якщо 28 лютого, але невисокосний рік
        day == 29 && month == 2 && (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0))))          // Якщо 29 лютого і високосний рік
            console.log("01." + String(month + 1).padStart(2, "0") + "." + year)
    else if ((day == 31 && (month == 4 || month == 6 || month == 9 || month == 11)) ||
        (day >= 30 && month == 2) ||
        (day == 29 && month == 2 && (year % 400 != 0 && (year % 4 != 0 || year % 100 == 0))))         // Якщо 31 число в короткому місяці або неіснуюче лютого
            console.log("Error date")
    else
        console.log((day + 1) + "." + String(month).padStart(2, "0") + "." + year)
    }
else
    console.log("Error date")
*/


// Додаткові завдання


// Завдання 3.1

/*
let a = +prompt("Start point : ")
let b = +prompt("End point : ")

let summa = 0
for (let i = a; i <= b; i++){
    summa +=i;
}
console.log(`Summa = ${summa}`)
*/


// Завдання 3.2

/*
let num = Math.abs(+prompt("Enter number : "))

let countNum = 0
do {
    num = Math.floor(num / 10)
    countNum++
} while (num > 0);
console.log(`Count of numbers = ${countNum}`)
*/


// Завдання 3.3

/*
let numArr = []
let countPos = 0, countNeg = 0, countZero = 0, countEven = 0, countOdd = 0
for (let i = 0; i < 10; i++) {
    let num = +prompt("Enter number : ")
    numArr.push(num)

    if(num > 0)
        countPos++;
    else if (num < 0)
        countNeg++
    else
        countZero++

    if (num % 2 == 0)
        countEven++
    else
        countOdd++
}
console.log(`Arr = ${numArr} \nCount of Pos =  ${countPos}; Count of Neg = ${countNeg}; Count of Zero = ${countZero}; 
Count of Even = ${countEven}; Count of Odd = ${countOdd} `)
*/


// Завдання 3.4

/*
let weekArr = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
let i = 0
while (1) {
    let input = prompt(`${weekArr[i]} Wonna see next day? `)
    console.log(`${weekArr[i]} Wonna see next day? `)
    i++
    if (i == 7)
        i = 0
    if (input == "No" || input == "NO" || input == "no" || input == null)
        break 
}
*/


// Завдання 4.1

/*
function FuctNum(num) {
    let res = 1
    for (let i = 1; i <= num; i++) {
        res *= i
    }
    return res;
}

let num = +prompt("Enter number : ")

console.log(`Fuctorial of ${num} = ${FuctNum(num)}`)
*/


// Завдання 4.2

/*
function ConvertNum(a, b, c) {
    let res = a + b + c
    return +res
}

let a = prompt("a : ")
let b = prompt("b : ")
let c = prompt("c : ")

let res = ConvertNum(a, b, c)
console.log(`Res : ${res} (${res} + 10 = ${res+10})`)
*/


// Завдання 4.3

/*
function area(a, b) {
    let res = 0
    if (a == "")
        res = b * b
    else if (b == "")
        res = a * a
    else 
        res = a * b
    return res
}

let Length = +prompt("Length : ")
let Width = +prompt("Width : ")

console.log(`Area : ${Length} * ${Width} = ${area(Length, Width)}`)
*/



// Завдання 4.4

/*
function convTime(h, m, s) {
    if (s >= 60){
        m += Math.floor(s / 60)
        s %= 60
    }
    if (m >= 60){
        h += Math.floor(m / 60)
        m %= 60
    }
    if (h >= 24)
        h %= 24
    console.log(`Time = ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`)
}


let hours = +prompt("Enter hours : ")
let minutes = +prompt("Enter minutes : ")
let seconds = +prompt("Enter seconds : ")
convTime(hours, minutes, seconds)
*/


// Завдання 4.5

/*
function reverseFunc(num, str = "") {
    let dig = num % 10
    let res = Math.floor(num / 10)
    str += dig
    if (res == 0){
        console.log(str)
        return
    }
    reverseFunc(res, str)
}

let num = +prompt("Enter number ")
reverseFunc(num)
*/



// Завдання 4.6

/*
function summaRecFunc(num, summa = 0) {
    let dig = num % 10
    let res = Math.floor(num / 10)
    summa += dig
    if (res == 0){
        console.log(summa)
        return
    }
    summaRecFunc(res, summa)
}

let num = +prompt("Enter number ")
summaRecFunc(num)
*/
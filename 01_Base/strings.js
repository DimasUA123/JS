// Завдання 1

console.log("1) Count of spaces: ")
function CountSpaceFunc(text) {
    let CountSp = 0
    for (let i = 0; i < text.length; i++) {
        if (text[i] == ' ')
            CountSp++
    }
    return CountSp
}

let text1 = "123 abc asdjn "
console.log(CountSpaceFunc(text1))


// Завдання 2

console.log("\n2) First uppercase letter")
function FirstLetToUp(text) {
    return text[0].toUpperCase() + text.slice(1);
}

let text2 = "abc asdjn "
console.log(FirstLetToUp(text2))


// Завдання 3

console.log("\n3) Count of words: ")
function CountWordsFunc(text) {
    let wordsArr = []
    text = text.trim()
    wordsArr = text.split(/\s+/)
    console.log(wordsArr)
    return wordsArr.length
}

let text3 = "123 abc asdjn dsd fngoi oiphtr"
console.log(CountWordsFunc(text3))


// Завдання 4 (4.1)

console.log("\n4.1) Abbreviation convert: ")
function abbreviation_1(text) {
    let wordsArr = []
    text = text.trim()
    wordsArr = text.split(/\s+/)
    console.log(wordsArr)

    let resArr = []
    for (let i = 0; i < wordsArr.length; i++) {
        resArr.push(wordsArr[i][0])
    }
    res = resArr.join('').toUpperCase()
    return res
}

let text4_1 = "cascading style sheets"
console.log(abbreviation_1(text4_1))


// або простіший варіант (4.2)

console.log("\n4.2) Abbreviation convert: ")
function abbreviation_2(text) {
    text = text.trim()
    wordsArr = text.split(/\s+/)
    console.log(wordsArr)

    let res = "";
    for (let i = 0; i < wordsArr.length; i++) {
        res += wordsArr[i][0];
    }
    return res.toUpperCase();
}

let text4_2 = "cascading style sheets"
console.log(abbreviation_2(text4_2))


// Завдання 5

console.log("\n5) Palindrome check: ")
function PalindromeCheckFunc(text) {
    let revText = text.split("").reverse().join("");

    if (revText == text)
        console.log(`Text '${text}' is palindrome`)
    else 
        console.log(`Text '${text}' is NOT palindrome`)

}

let text5 = "12321"
PalindromeCheckFunc(text5)


// Завдання 6

console.log("\n6) URL Info: ")
function URLInfoFunc(text) {
    text = text.split("/");
    console.log(`Protocol: ${text[0].replace(":", "")}, domain: ${text[2]}, path: ${"/" + text.slice(3).join("/")}`)
}

let text6 = "https://itstep.org/ua/about"
URLInfoFunc(text6)
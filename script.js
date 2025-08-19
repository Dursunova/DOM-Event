function values() {
    let firstNum = Number(document.querySelector(".first").value)
    let secNum = Number(document.querySelector(".second").value)
    return [firstNum, secNum]
}

function sum(a, b) {
    return a + b
}
function minus(a, b) {
    return a - b
}
function mult(a, b) {
    return a * b 
}
function divide(a, b) {
    if (b == 0) {
        return "It can't be divided";
    }
    return a / b;
}

let result = document.querySelector(".result")
let plusBtn = document.querySelector(".plus")
plusBtn.addEventListener("click", () => {
    let [a, b] = values();
    result.textContent = `${sum(a, b)}`
})

let minusBtn = document.querySelector(".minus")
minusBtn.addEventListener("click", () => {
    let [a, b] = values();
    result.textContent = `${minus(a, b)}`
})

let multBtn = document.querySelector(".mult")
multBtn.addEventListener("click", () => {
    let [a, b] = values();
    result.textContent = `${mult(a, b)}`
})

let divideBtn = document.querySelector(".divide")
divideBtn.addEventListener("click", () => {
    let [a, b] = values();
    result.textContent = `${divide(a, b)}`
})
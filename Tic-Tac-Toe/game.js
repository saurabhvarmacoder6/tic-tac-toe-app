let buttons = document.querySelectorAll(".btn");
let btn1 = document.querySelector(".btn1");
let btn2 = document.querySelector(".btn2");
let btn3 = document.querySelector(".btn3");
let btn4 = document.querySelector(".btn4");
let btn5 = document.querySelector(".btn5");
let btn6 = document.querySelector(".btn6");
let btn7 = document.querySelector(".btn7");
let btn8 = document.querySelector(".btn8");
let btn9 = document.querySelector(".btn9");
let heading = document.querySelector(".heading");
let newGameBtn = document.querySelector(".new-game");

let turn = "o";

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {

        if (turn === "o") {
            button.innerText = "O"
            turn = "X"
        } else {
            button.innerText = "X"
            turn = "o"
        }
        button.disabled = true

        if (((btn1.innerText || "a") === (btn2.innerText || "b") && btn2.innerText === btn3.innerText) ||
            ((btn1.innerText || "a") === (btn4.innerText || "b") && btn4.innerText === btn7.innerText) ||
            ((btn1.innerText || "a") === (btn5.innerText || "b") && btn5.innerText === btn9.innerText) ||
            ((btn2.innerText || "a") === (btn5.innerText || "b") && btn5.innerText === btn8.innerText) ||
            ((btn3.innerText || "a") === (btn5.innerText || "b") && btn5.innerText === btn7.innerText) ||
            ((btn4.innerText || "a") === (btn5.innerText || "b") && btn5.innerText === btn6.innerText) ||
            ((btn3.innerText || "a") === (btn6.innerText || "b") && btn6.innerText === btn9.innerText) ||
            ((btn7.innerText || "a") === (btn8.innerText || "b") && btn8.innerText === btn9.innerText)) {
            heading.innerText = `Winner is ${button.innerText}`
            buttons.forEach((val) => {
                val.disabled = true
            })
        }
    })
})

newGameBtn.addEventListener("click", () => {
    buttons.forEach((button) => {
        button.disabled = false;
        button.innerText = "";
    })
    heading.innerText = "";
})
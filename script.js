// nazwy zmiennych
let input = document.getElementById("input");
let clear = document.getElementById("C");
let clearAll = document.getElementById("AC");
let percent = document.getElementById("percent");
let divide = document.getElementById("divide");
let in7 = document.getElementById("in7");
let in8 = document.getElementById("in8");
let in9 = document.getElementById("in9");
let multiply = document.getElementById("multiply");
let in4 = document.getElementById("in4");
let in5 = document.getElementById("in5");
let in6 = document.getElementById("in6");
let sub = document.getElementById("sub");
let in1 = document.getElementById("in1");
let in2 = document.getElementById("in2");
let in3 = document.getElementById("in3");
let sum = document.getElementById("sum");
let in0 = document.getElementById("in0");
let dot = document.getElementById("dot");
let equal = document.getElementById("equal");

let temp = 0;
let lastOperation = "";
let tempLastOperation = "";
let tempEqual = 0;

let numbers = document.querySelectorAll(".numb");
let operations = document.querySelectorAll(".operation");

//funkcje
//
//wpisywanie liczb
numbers.forEach((number) => {
    number.addEventListener("click", () => {
        if (parseInt(input.innerText) != 0) {
            if (lastOperation != "") {
                input.innerText = number.innerText;
                tempLastOperation = lastOperation;
                tempEqual = lastEquesion(lastOperation, temp)
                lastOperation = "";
                console.log(`tempEqual: ${tempEqual}`)
            } else {
                input.innerText += number.innerText;
            }
        } else {
            input.innerText = number.innerText;
        }
    });
});
//operator
operations.forEach((operation) => {
    operation.addEventListener("click", () => {
        temp = input.innerText;
        lastOperation = operation.innerText;
        console.log(temp, lastOperation)
    });
});

//czyszcenie liczby
clear.addEventListener("click", () => {
    input.innerText = "0";
});
//czyszczenie wszystkiego
clearAll.addEventListener("click", () => {
    input.innerText = "0";
    lastOperation = "";
    temp = 0;
    tempEqual = 0;
});

//ostatnie dzialanie
let lastEquesion = (lastOperation, temp) => {
    let a = parseInt(temp)
    let b = parseInt(tempEqual)
    if (lastOperation === "+") {
        console.log(temp, tempEqual)
        return tempEqual = a+b
    } else if (lastOperation === "-") {
        return tempEqual = a-b
    } else if (lastOperation === "x") {
        return tempEqual = a*b
    } else if (lastOperation === "/") {
        return tempEqual = a/b
    }
};

//wynik
equal.addEventListener("click", () => {
    let a = parseInt(tempEqual)
    let b = parseInt(input.innerText)
    equal = b + a
    input.innerText = equal
    console.log(`temp: ${temp}, lastOper: ${lastOperation}, tempLastOp: ${tempLastOperation}, tempEqu: ${tempEqual}`)
})
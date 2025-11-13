let resetDisplayValue = false;
let displayValue = document.getElementById("current");
let previousDisplayValue = document.getElementById("previous");
            
function clearCurrent() {
    displayValue.innerHTML = "";
}

function clearAll () {
    clearCurrent();
    previousDisplayValue.innerHTML = "";
}

function appendToDisplay(value) {
    if (resetDisplayValue) {
        clearAll()
        resetDisplayValue = false;
    }
    displayValue.innerHTML = `${displayValue.innerHTML}${value}`;
}

function lastCharIsOperand() {
    const previousValue = previousDisplayValue.innerHTML;
    const lastChar = previousValue[previousValue.length - 1];
    return ["+", "-", "*","/"].includes(lastChar)
}

function changeOperand(newOperand){
    const previousValueWithoutOperand = previousDisplayValue.innerHTML.substring(0, previousDisplayValue.innerHTML.length - 1);
    previousDisplayValue.innerHTML = previousValueWithoutOperand.concat(newOperand);
}

function selectOperand(operand) {
    if (lastCharIsOperand() & displayValue.innerHTML == ""){
       changeOperand(operand)
    } else {
       const previousValue = previousDisplayValue.innerHTML == "" && displayValue.innerHTML == "" ? "0" : previousDisplayValue.innerHTML;
       previousDisplayValue.innerHTML  = `${previousValue}${displayValue.innerHTML}${operand}`;
    }
    displayValue.innerHTML = "";
}

function isLastCharNotNumber(){
    const previousValue = previousDisplayValue.innerHTML;
    const lastChar = previousValue[previousValue.length - 1];
    console.log(lastChar)
    return !["1", "2", "3","4", "5", "6", "7", "8", "9", "0"].includes(lastChar)
}
           
function calculate() {
    if (isLastCharNotNumber()) {
        previousDisplayValue.innerHTML  = `${previousDisplayValue.innerHTML}0`;
    }
    try {
        const operation = `${previousDisplayValue.innerHTML}${displayValue.innerHTML}`;
        previousDisplayValue.innerHTML = operation;
        const result = eval(operation);
        displayValue.innerHTML = result;
        resetDisplayValue = true;
    } catch {
        displayValue.innerHTML = "Error";
        resetDisplayValue = true;
    }
}

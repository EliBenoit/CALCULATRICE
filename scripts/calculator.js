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

function lastCharIsOperand() {
    const previousValue = previousDisplayValue.innerHTML;
    const lastChar = previousValue[previousValue.length - 1];
    return ["+", "-", "*","/"].includes(lastChar)
}

function appendToDisplay(value) {
    if (resetDisplayValue) {
        clearAll()
        resetDisplayValue = false;
    }
    displayValue.innerHTML = `${displayValue.innerHTML}${value}`;
}

function changeOperand(newOperand){
    const previousValueWithoutOperand = previousDisplayValue.innerHTML.substring(0, previousDisplayValue.innerHTML.length - 1);
    previousDisplayValue.innerHTML = previousValueWithoutOperand.concat(newOperand);
}

function selectOperand(operand) {
    if (lastCharIsOperand() & displayValue.innerHTML == ""){
       changeOperand(operand)
    } else {
       previousDisplayValue.innerHTML  = `${previousDisplayValue.innerHTML}${displayValue.innerHTML}${operand}`;
    }
    displayValue.innerHTML = "";
}
           
function calculate() {
    try {
        const operation = `${previousDisplayValue.innerHTML}${displayValue.innerHTML}`;
        previousDisplayValue.innerHTML = operation;
        const result = eval(operation);
        displayValue.innerHTML = result;
        resetDisplayValue = true;
    } catch {
        displayValue.innerHTML = "Error";
    }
}

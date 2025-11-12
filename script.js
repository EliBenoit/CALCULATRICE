 let resetDisplayValue = false;
            let displayValue = document.getElementById("current");
            let previousDisplayValue = document.getElementById("previous");
            
           function clear() {
                displayValue.innerHTML = "";
           }

           function clearAll () {
                clear();
                previousDisplayValue.innerHTML = "";
           }

            function appendToDisplay(value) {
                if (resetDisplayValue) {
                    clearAll()
                    resetDisplayValue = false;
                }
                displayValue.innerHTML = `${displayValue.innerHTML}${value}`;
            }

            function selectOperand(operand) {
                previousDisplayValue.innerHTML  = `${previousDisplayValue.innerHTML}${displayValue.innerHTML} ${operand} `;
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
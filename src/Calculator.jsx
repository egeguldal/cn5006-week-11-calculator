import { useState } from "react";

function Calculator() {

    const [display, setDisplay] = useState("0");
    const [firstNumber, setFirstNumber] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

    // Handle number buttons
    function handleNumber(number) {
        if (waitingForSecondNumber || display === "0" || display === "Error") {
            setDisplay(number);
            setWaitingForSecondNumber(false);
        } else {
            setDisplay(display + number);
        }
    }

    // Handle mathematical operators
    function handleOperator(selectedOperator) {
        if (display === "Error") {
            return;
        }

        setFirstNumber(Number(display));
        setOperator(selectedOperator);
        setWaitingForSecondNumber(true);
    }

    // Calculate the result
    function handleEquals() {
        if (
            firstNumber === null ||
            operator === null ||
            waitingForSecondNumber
        ) {
            return;
        }

        const secondNumber = Number(display);
        let result;

        switch (operator) {
            case "+":
                result = firstNumber + secondNumber;
                break;

            case "-":
                result = firstNumber - secondNumber;
                break;

            case "*":
                result = firstNumber * secondNumber;
                break;

            case "/":
                if (secondNumber === 0) {
                    result = "Error";
                } else {
                    result = firstNumber / secondNumber;
                }
                break;

            default:
                return;
        }

        if (typeof result === "number" && Number.isFinite(result)) {
            setDisplay(String(Number(result.toPrecision(12))));
        } else {
            setDisplay("Error");
        }

        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecondNumber(true);
    }

    // Clear the calculator
    function handleClear() {
        setDisplay("0");
        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecondNumber(false);
    }

    // Delete the last character
    function handleDelete() {
        if (display === "Error") {
            handleClear();
            return;
        }

        if (waitingForSecondNumber) {
            return;
        }

        const newDisplay = display.slice(0, -1);

        if (newDisplay === "" || newDisplay === "-") {
            setDisplay("0");
        } else {
            setDisplay(newDisplay);
        }
    }

    // Handle decimal point
    function handleDecimal() {
        if (waitingForSecondNumber || display === "Error") {
            setDisplay("0.");
            setWaitingForSecondNumber(false);
        } else if (!display.includes(".")) {
            setDisplay(display + ".");
        }
    }

    return (
        <div className="calculator">

            <div className="display">{display}</div>

            <div className="buttons">

                <button className="clear" onClick={handleClear}>AC</button>
                <button className="delete" onClick={handleDelete}>DEL</button>
                <button className="operator" onClick={() => handleOperator("/")}>/</button>
                <button className="operator" onClick={() => handleOperator("*")}>*</button>

                <button onClick={() => handleNumber("7")}>7</button>
                <button onClick={() => handleNumber("8")}>8</button>
                <button onClick={() => handleNumber("9")}>9</button>
                <button className="operator" onClick={() => handleOperator("-")}>-</button>

                <button onClick={() => handleNumber("4")}>4</button>
                <button onClick={() => handleNumber("5")}>5</button>
                <button onClick={() => handleNumber("6")}>6</button>
                <button className="operator" onClick={() => handleOperator("+")}>+</button>

                <button onClick={() => handleNumber("1")}>1</button>
                <button onClick={() => handleNumber("2")}>2</button>
                <button onClick={() => handleNumber("3")}>3</button>
                <button className="equals" onClick={handleEquals}>=</button>

                <button className="zero" onClick={() => handleNumber("0")}>0</button>
                <button onClick={handleDecimal}>.</button>

            </div>

        </div>
    );
}

export default Calculator;  
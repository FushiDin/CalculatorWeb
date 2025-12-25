import { useState } from 'react';
import styles from './Num.module.css'

function NumCalculator() {
    const [curent, setCurent] = useState("0");
    const [previous, setPrevious] = useState(null);
    const [operation, setOperation] = useState(null);

    const handleNumber = (num) => {
        if (curent === "0") {
            setCurent(num);
        } else {
            setCurent(curent + num)
        }
    };

    const handleOperation = (op) => {
        setPrevious(curent)
        setOperation(op)
        setCurent("0")
    };

    const calculator = () => {
        const prev = parseFloat(previous);
        const curr = parseFloat(curent);

        if (isNaN(prev) || isNaN(curr)) return;

        let result;

        switch (operation) {
            case "+":
                result = prev + curr;
                break;
            case "-":
                result = prev - curr;
                break;
            case "*":
                result = prev * curr;
                break;
            case "/":
                result = curr === 0 ? "Ошибка" : prev / curr;
                break;
            default:
                return;
        }

        setCurent(result.toString());
        setPrevious(null);
        setOperation(null);
    };


    const deletAll = () => {
        setCurent("0");
        setPrevious(null);
        setOperation(null);
    };


    const handleProcent = () => {
        if (!previous || !operation) return;

        const prev = parseFloat(previous);
        const curr = parseFloat(curent);

        if (isNaN(prev) || isNaN(curr)) return;

        let procentResultate

        if (operation === "+" || operation === "-") {
            procentResultate = (prev * curr) / 100;
        } else {
            procentResultate = curr / 100
        }
        setCurent(procentResultate.toString());
    };


    const handleDot = () => {
        if (!curent.includes(".")) {
            setCurent(curent + ".");
        }
    };

    const HelloWorld = () => {
        setCurent("Hello World!");
    }
    const deleteLast = () => {
        setCurent(curent.length > 1 ? curent.slice(0, -1) : "0");
    };

    return (
        <div className={styles.Num}>
            <div className={styles.square}>
            </div>
            <div className={styles.numbers}>
                <button onClick={() => handleNumber("1")}>1</button>
                <button onClick={() => handleNumber("4")}>4</button>
                <button onClick={() => handleNumber("7")}>7</button>
                <button onClick={() => handleOperation("+")}>+</button>
                <button onClick={() => handleOperation("/")}>/</button>
                <button onClick={() => handleNumber("2")}>2</button>
                <button onClick={() => handleNumber("5")}>5</button>
                <button onClick={() => handleNumber("8")}>8</button>
                <button onClick={() => handleNumber("0")}>0</button>
                <button onClick={() => handleProcent("%")}>%</button>
                <button onClick={() => handleNumber("3")}>3</button>
                <button onClick={() => handleNumber("6")}>6</button>
                <button onClick={() => handleNumber("9")}>9</button>    
                <button onClick={() => handleOperation("-")}>-</button>
                <button onClick={() => handleOperation("*")}>x</button>
                <button onClick={deleteLast}>-x-&gt;</button>
                <button onClick={deletAll}>C</button>
                <button onClick={() => handleDot(".")}>.</button>
                <button onClick={calculator}>=</button>
                <button onClick={() => HelloWorld("Hello World!")}>Click</button>
            </div>
            <div className={styles.inputs}>
                <input
                    type="text"
                    value={curent}
                    readOnly />
            </div>
        </div>
    )
}

export default NumCalculator;
/* =========================================
   PROFESSIONAL SCIENTIFIC CALCULATOR
   JavaScript
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

const display = document.getElementById("display");
const expressionDisplay = document.getElementById("expression");
const modeBtn = document.getElementById("modeBtn");

const buttons = document.querySelectorAll(".btn");


/* =========================================
   2. VARIABLES
========================================= */

let expression = "";
let result = "";
let degreeMode = true;


/* =========================================
   3. INITIAL DISPLAY
========================================= */

display.textContent = "0";
expressionDisplay.textContent = "0";


/* =========================================
   4. UPDATE DISPLAY
========================================= */

function updateDisplay() {

    expressionDisplay.textContent =
        expression || "0";

    display.textContent =
        result || expression || "0";
}


/* =========================================
   5. ADD VALUE TO EXPRESSION
========================================= */

function addValue(value) {

    if (result !== "") {

        expression = "";
        result = "";
    }

    expression += value;

    updateDisplay();
}


/* =========================================
   6. CLEAR CALCULATOR
========================================= */

function clearCalculator() {

    expression = "";
    result = "";

    updateDisplay();
}


/* =========================================
   7. DELETE LAST CHARACTER
========================================= */

function deleteLast() {

    if (result !== "") {

        result = "";
    }

    expression =
        expression.slice(0, -1);

    updateDisplay();
}


/* =========================================
   8. FORMAT RESULT
========================================= */

function formatResult(value) {

    if (!Number.isFinite(value)) {
        throw new Error("Invalid Result");
    }

    if (Math.abs(value) < 1e-12) {
        value = 0;
    }

    return Number.parseFloat(
        value.toFixed(12)
    ).toString();
}


/* =========================================
   9. DEGREE / RADIAN CONVERSION
========================================= */

function toRadians(angle) {

    return angle * Math.PI / 180;
}


/* =========================================
   10. SIN
========================================= */

function calculateSin() {

    const value =
        getCurrentNumber();

    const angle =
        degreeMode
            ? toRadians(value)
            : value;

    result =
        formatResult(Math.sin(angle));

    updateDisplay();
}


/* =========================================
   11. COS
========================================= */

function calculateCos() {

    const value =
        getCurrentNumber();

    const angle =
        degreeMode
            ? toRadians(value)
            : value;

    result =
        formatResult(Math.cos(angle));

    updateDisplay();
}


/* =========================================
   12. TAN
========================================= */

function calculateTan() {

    const value =
        getCurrentNumber();

    const angle =
        degreeMode
            ? toRadians(value)
            : value;

    const cosValue =
        Math.cos(angle);

    if (Math.abs(cosValue) < 1e-12) {

        throw new Error(
            "Undefined Tan"
        );
    }

    result =
        formatResult(Math.tan(angle));

    updateDisplay();
}


/* =========================================
   13. SQUARE ROOT
========================================= */

function calculateSquareRoot() {

    const value =
        getCurrentNumber();

    if (value < 0) {

        throw new Error(
            "Invalid √"
        );
    }

    result =
        formatResult(
            Math.sqrt(value)
        );

    updateDisplay();
}


/* =========================================
   14. SQUARE
========================================= */

function calculateSquare() {

    const value =
        getCurrentNumber();

    result =
        formatResult(
            Math.pow(value, 2)
        );

    updateDisplay();
}


/* =========================================
   15. LOG
========================================= */

function calculateLog() {

    const value =
        getCurrentNumber();

    if (value <= 0) {

        throw new Error(
            "Invalid Log"
        );
    }

    result =
        formatResult(
            Math.log10(value)
        );

    updateDisplay();
}


/* =========================================
   16. NATURAL LOG
========================================= */

function calculateLn() {

    const value =
        getCurrentNumber();

    if (value <= 0) {

        throw new Error(
            "Invalid Ln"
        );
    }

    result =
        formatResult(
            Math.log(value)
        );

    updateDisplay();
}


/* =========================================
   17. GET CURRENT NUMBER
========================================= */

function getCurrentNumber() {

    if (result !== "") {

        return Number(result);
    }

    if (expression === "") {

        throw new Error(
            "Enter a number"
        );
    }

    const value =
        Number(expression);

    if (Number.isNaN(value)) {

        throw new Error(
            "Enter one number"
        );
    }

    return value;
}


/* =========================================
   18. POWER
========================================= */

function calculatePower() {

    const value =
        getCurrentNumber();

    expression =
        `${value}^`;

    result = "";

    updateDisplay();

    expressionDisplay.textContent =
        expression;
}


/* =========================================
   19. BASIC CALCULATION
========================================= */

function calculateExpression() {

    if (expression === "") {

        return;
    }

    try {

        let safeExpression =
            expression;

        /* Replace symbols */

        safeExpression =
            safeExpression
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/−/g, "-")
                .replace(/π/g, "Math.PI")
                .replace(/\be\b/g, "Math.E");

        /* Replace percentage */

        safeExpression =
            safeExpression.replace(
                /(\d+(?:\.\d+)?)%/g,
                "($1/100)"
            );

        /* Replace power operator */

        safeExpression =
            safeExpression.replace(
                /\^/g,
                "**"
            );

        /*
           Allow only calculator characters
        */

        const allowedPattern =
            /^[0-9+\-*/().%\sMathPIE]+$/;

        if (!allowedPattern.test(
            safeExpression
        )) {

            throw new Error(
                "Invalid Expression"
            );
        }

        /*
           Calculate expression
        */

        const calculated =
            Function(
                `"use strict"; return (${safeExpression})`
            )();

        if (
            typeof calculated !== "number" ||
            !Number.isFinite(calculated)
        ) {

            throw new Error(
                "Invalid Result"
            );
        }

        result =
            formatResult(calculated);

        expressionDisplay.textContent =
            expression + " =";

        display.textContent =
            result;

    } catch (error) {

        result = "";

        display.textContent =
            error.message ||
            "Error";

    }
}


/* =========================================
   20. SCIENTIFIC FUNCTION HANDLER
========================================= */

function handleScientificAction(action) {

    try {

        switch (action) {

            case "sqrt":
                calculateSquareRoot();
                break;

            case "square":
                calculateSquare();
                break;

            case "sin":
                calculateSin();
                break;

            case "cos":
                calculateCos();
                break;

            case "tan":
                calculateTan();
                break;

            case "log":
                calculateLog();
                break;

            case "ln":
                calculateLn();
                break;

            case "power":
                calculatePower();
                break;

            default:
                break;
        }

    } catch (error) {

        result = "";

        display.textContent =
            error.message ||
            "Error";
    }
}


/* =========================================
   21. BUTTON EVENTS
========================================= */

buttons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            const value =
                button.dataset.value;

            const action =
                button.dataset.action;


            /* Clear */

            if (action === "clear") {

                clearCalculator();

                return;
            }


            /* Delete */

            if (action === "delete") {

                deleteLast();

                return;
            }


            /* Calculate */

            if (action === "calculate") {

                calculateExpression();

                return;
            }


            /* Scientific */

            if (
                action === "sqrt" ||
                action === "square" ||
                action === "sin" ||
                action === "cos" ||
                action === "tan" ||
                action === "log" ||
                action === "ln" ||
                action === "power"
            ) {

                handleScientificAction(
                    action
                );

                return;
            }


            /* Pi */

            if (value === "PI") {

                addValue("π");

                return;
            }


            /* Euler's number */

            if (value === "E") {

                addValue("e");

                return;
            }


            /* Normal value */

            if (value !== undefined) {

                addValue(value);
            }

        }
    );

});


/* =========================================
   22. DEGREE MODE BUTTON
========================================= */

modeBtn.addEventListener(
    "click",
    function() {

        degreeMode =
            !degreeMode;

        modeBtn.textContent =
            degreeMode
                ? "DEG"
                : "RAD";
    }
);


/* =========================================
   23. KEYBOARD SUPPORT
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        const key =
            event.key;


        /* Numbers */

        if (
            key >= "0" &&
            key <= "9"
        ) {

            addValue(key);

            return;
        }


        /* Decimal */

        if (key === ".") {

            addValue(".");

            return;
        }


        /* Operators */

        if (
            key === "+" ||
            key === "-" ||
            key === "*" ||
            key === "/" ||
            key === "%"
        ) {

            addValue(key);

            return;
        }


        /* Brackets */

        if (
            key === "(" ||
            key === ")"
        ) {

            addValue(key);

            return;
        }


        /* Enter */

        if (
            key === "Enter" ||
            key === "="
        ) {

            event.preventDefault();

            calculateExpression();

            return;
        }


        /* Backspace */

        if (key === "Backspace") {

            event.preventDefault();

            deleteLast();

            return;
        }


        /* Escape */

        if (key === "Escape") {

            clearCalculator();

            return;
        }

    }
);


/* =========================================
   24. CONSOLE TEST
========================================= */

console.log(
    "Scientific Calculator Loaded Successfully!"
);
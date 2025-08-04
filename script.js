// Get the display element from the DOM
const display = document.getElementById('display');

/**
 * Appends the given input (number or operator) to the display screen.
 * @param {string} input - The character to add to the display.
 */
function appendToDisplay(input) {
    display.value += input;
}

/**
 * Clears the entire display screen.
 */
function clearDisplay() {
    display.value = "";
}

/**
 * Deletes the last character from the display.
 */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/**
 * Calculates the expression currently in the display.
 * It uses the eval() function for simplicity but includes error handling.
 */
function calculateResult() {
    try {
        // The eval() function evaluates JavaScript code represented as a string.
        // While powerful, it can be a security risk if used with untrusted input.
        // For a controlled calculator project, it's a simple way to perform calculations.
        const result = eval(display.value);
        
        // Check for invalid results like Infinity or NaN
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        // If an error occurs during evaluation (e.g., "5++3"), display "Error".
        display.value = "Error";
    }
}
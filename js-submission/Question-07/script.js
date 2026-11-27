
// Generate random secret number between 1 and 50
let secretNumber = Math.floor(Math.random() * 50) + 1;

// Function to check the guess
function checkGuess() {

    // Get user input
    let userGuess = Number(document.getElementById("userGuess").value);

    // Check the guess using nested if conditions
    if (userGuess === secretNumber) {
        document.getElementById("result").innerHTML = "Correct guess!";
    }
    else {
        if (userGuess >= secretNumber - 3 && userGuess <= secretNumber + 3) {
            document.getElementById("result").innerHTML = "Very close!";
        }
        else if (userGuess > secretNumber) {
            document.getElementById("result").innerHTML = "Too high";
        }
        else {
            document.getElementById("result").innerHTML = "Too low";
        }
    }
}

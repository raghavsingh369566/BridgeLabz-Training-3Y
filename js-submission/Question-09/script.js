
// Generate two random numbers between 1 and 20
let num1 = Math.floor(Math.random() * 20) + 1;
let num2 = Math.floor(Math.random() * 20) + 1;

// Generate random operator
let operators = ['+', '-', '*', '/'];
let operator = operators[Math.floor(Math.random() * 4)];

// Calculate answer using switch
let correctAnswer;

switch (operator) {

    case '+':
        correctAnswer = num1 + num2;
        break;

    case '-':
        correctAnswer = num1 - num2;
        break;

    case '*':
        correctAnswer = num1 * num2;
        break;

    case '/':
        correctAnswer = (num1 / num2).toFixed(2);
        break;
}

// Display question and answer in console
console.log("Question: " + num1 + " " + operator + " " + num2);
console.log("Correct Answer: " + correctAnswer);

// Display on webpage
function generateQuiz() {

    document.getElementById("question").innerHTML =
        "Solve: " + num1 + " " + operator + " " + num2;

    document.getElementById("answer").innerHTML =
        "Correct Answer: " + correctAnswer;
}

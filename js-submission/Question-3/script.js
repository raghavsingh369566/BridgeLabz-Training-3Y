
// Array containing expenses for 5 categories
let expenses = [5000, 2000, 8000, 1500, 2500];

// Calculate total expenses
let totalExpense = expenses.reduce((sum, expense) => sum + expense, 0);

// Calculate average expenses
let averageExpense = totalExpense / expenses.length;

// Calculate 10% tax
let tax = totalExpense * 0.10;

// Add tax to total using assignment operator
let finalAmount = totalExpense;
finalAmount += tax;

// Display results in browser
document.getElementById("expenseResult").innerHTML = `
    <h3>Expense Details</h3>
    <p>Food: Rs. ${expenses[0].toFixed(2)}</p>
    <p>Travel: Rs. ${expenses[1].toFixed(2)}</p>
    <p>Rent: Rs. ${expenses[2].toFixed(2)}</p>
    <p>Bills: Rs. ${expenses[3].toFixed(2)}</p>
    <p>Leisure: Rs. ${expenses[4].toFixed(2)}</p>
    <hr>
    <p>Total Expense: Rs. ${totalExpense.toFixed(2)}</p>
    <p>Average Expense: Rs. ${averageExpense.toFixed(2)}</p>
    <p>Tax (10%): Rs. ${tax.toFixed(2)}</p>
    <h3>Final Amount: Rs. ${finalAmount.toFixed(2)}</h3>
`;

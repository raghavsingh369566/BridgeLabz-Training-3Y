
let menu = [
    { name: "Pizza", price: 200 },
    { name: "Burger", price: 100 },
    { name: "Pasta", price: 150 },
    { name: "Sandwich", price: 80 }
];

function calculateBill(orderItems) {

    // Get prices using map()
    let prices = orderItems.map(item => {

        let food = menu.find(m => m.name === item);

        if (!food) {
            throw new Error("Invalid item: " + item);
        }

        return food.price;
    });

    // Calculate total using reduce()
    let total = prices.reduce((sum, price) => sum + price, 0);

    return total;
}

// Valid order
try {
    let order = ["Pizza", "Burger", "Pasta"];

    console.log("Ordered Items:", order);
    console.log("Total Bill: Rs.", calculateBill(order));
}
catch (error) {
    console.log("Order Failed:", error.message);
}

// Invalid order
try {
    let order = ["Pizza", "Sushi"];

    console.log("Total Bill:", calculateBill(order));
}
catch (error) {
    console.log("Error:", error.message);
}

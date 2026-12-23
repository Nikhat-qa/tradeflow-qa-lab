
const order = {
    stock: "AAPL",
    quantity: 20,
    price: 150,
    orderType: "BUY"
};

// Create a reusable function
function calculateExpectedTotal(quantity, price) {
    return quantity * price;
}

// Calculate expected total
const expectedTotal = calculateExpectedTotal(
    order.quantity,
    order.price
);

// Simulated actual result from the application
const actualTotal = 2800;

console.log("Stock:", order.stock);
console.log("Quantity:", order.quantity);
console.log("Price:", order.price);
console.log("Expected Total:", expectedTotal);
console.log("Actual Total:", actualTotal);

// Validate the result
const assert = require("node:assert/strict");

try {
    assert.strictEqual(
        actualTotal,
        expectedTotal,
        "Order total does not match!"
    );

    console.log("TEST PASSED");

} catch (error) {
    console.log("TEST FAILED");
    console.log(error.message);
}

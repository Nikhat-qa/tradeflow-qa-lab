
const orders = [
    {
        stock: "AAPL",
        quantity: 10,
        price: 150,
        orderType: "BUY",
        expectedTotal: 1500
    },
    {
        stock: "MSFT",
        quantity: 5,
        price: 400,
        orderType: "BUY",
         expectedTotal: 2000
    },
    {
        stock: "GOOGL",
        quantity: 8,
        price: 170,
        orderType: "SELL",
         expectedTotal: 1360
    }
];

console.log("Starting Multiple Order Tests");

for (const order of orders) {

    const total = order.quantity * order.price;

    console.log("--------------------");
    console.log("Stock:", order.stock);
    console.log("Quantity:", order.quantity);
    console.log("Price:", order.price);
    console.log("Order Type:", order.orderType);
    console.log("Expected Total:", total);
}

console.log("--------------------");
console.log("All order tests completed");


console.log("Starting Order Filtering Tests");

// 1. Find all BUY orders
const buyOrders = orders.filter(order => {
    return order.orderType === "BUY";
});

console.log("BUY Orders:", buyOrders);

// 2. Find the AAPL order
const appleOrder = orders.find(order => {
    return order.stock === "AAPL";
});

console.log("AAPL Order:", appleOrder);

// 3. Check whether a SELL order exists
const hasSellOrder = orders.some(order => {
    return order.orderType === "SELL";
});

console.log("Has SELL Order:", hasSellOrder);


console.log("Starting Map and ForEach Tests");

// Test 1: Print every stock using forEach()
console.log("Stock Names:");

orders.forEach(order => {
    console.log(order.stock);
});

// Test 2: Calculate totals using map()
const orderTotals = orders.map(order => {
    return order.quantity * order.price;
});

console.log("All Order Totals:", orderTotals);

// Test 3: Get only stock names using map()
const stockNames = orders.map(order => {
    return order.stock;
});

console.log("Stock List:", stockNames);
module.exports = orders;
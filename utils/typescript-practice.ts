
// String data type
const stockName: string = "AAPL";

// Number data type
const quantity: number = 10;

// Number data type
const stockPrice: number = 150;

// Boolean data type
const isMarketOpen: boolean = true;

// Function with typed parameters and return value
function calculateTotal(
    quantity: number,
    price: number
): number {
    return quantity * price;
}

const orderTotal: number = calculateTotal(
    quantity,
    stockPrice
);

console.log("Stock:", stockName);
console.log("Quantity:", quantity);
console.log("Price:", stockPrice);
console.log("Market Open:", isMarketOpen);
console.log("Order Total:", orderTotal);

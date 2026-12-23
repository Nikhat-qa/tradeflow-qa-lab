const calculateTotal = (quantity, price) => {
    return quantity * price;
};

const total = calculateTotal(3, 250);

const expectedTotal = 750;

if (total === expectedTotal) {
    console.log("TEST PASSED");
} else {
    console.log("TEST FAILED");
}

console.log("Actual Total:", total);

function calculateOrderTotal(quantity, price) {

    return quantity * price;

}
function calculateTradingFee(orderTotal) {

    if (!Number.isFinite(orderTotal) || orderTotal <= 0) {
    throw new Error("Order value must be a positive finite number");
}

    let fee = orderTotal * 0.005;

    if (fee < 1) {
        return 1;
    }

    if (fee > 20) {
        return 20;
    }

    return fee;
}
module.exports = {
    calculateOrderTotal,
    calculateTradingFee
};


const { test, expect } = require('@playwright/test');

const orders = require('../test-data/multiple-orders');
const { calculateOrderTotal } = require('../utils/trading-utils');

for (const order of orders) {

    test(`Validate ${order.stock} order total`, async () => {

        const actualTotal = calculateOrderTotal(order.quantity, order.price);

        const expectedTotal = order.expectedTotal;

        console.log('Stock:', order.stock);
        console.log('Order Type:', order.orderType);
        console.log('Expected Total:', expectedTotal);
        console.log('Actual Total:', actualTotal);

        expect(actualTotal).toBe(expectedTotal);

    });

}

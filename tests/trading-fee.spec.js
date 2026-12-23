
const { test, expect } = require('@playwright/test');

const tradingFeeData = require('../test-data/trading-fee-data');

const { calculateTradingFee } = require('../utils/trading-utils');

for (const data of tradingFeeData) {

    test(`${data.testCaseId} - ${data.scenario}`, async () => {

        const actualFee = calculateTradingFee(data.orderTotal);

        const expectedFee = data.expectedFee;

        console.log('Test Case ID:', data.testCaseId);
        console.log('Scenario:', data.scenario);
        console.log('Order Total:', data.orderTotal);
        console.log('Expected Fee:', expectedFee);
        console.log('Actual Fee:', actualFee);

        expect(actualFee).toBeCloseTo(expectedFee, 5);

    });

}

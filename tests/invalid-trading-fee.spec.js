
const { test, expect } = require('@playwright/test');

const invalidTradingFeeData = require('../test-data/invalid-trading-fee-data');

const { calculateTradingFee } = require('../utils/trading-utils');

for (const data of invalidTradingFeeData) {

    test(`${data.testCaseId} - ${data.scenario}`, async () => {

        console.log('Test Case ID:', data.testCaseId);
        console.log('Scenario:', data.scenario);
        console.log('Invalid Order Value:', data.orderTotal);

        expect(() => calculateTradingFee(data.orderTotal))
            .toThrow("Order value must be a positive finite number");

    });

}

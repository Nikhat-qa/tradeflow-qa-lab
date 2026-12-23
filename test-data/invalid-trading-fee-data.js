
const invalidTradingFeeData = [
    {
        testCaseId: "TC_FEE_010",
        scenario: "Zero order value",
        orderTotal: 0
    },
    {
        testCaseId: "TC_FEE_011",
        scenario: "Negative order value",
        orderTotal: -100
    },
    {
        testCaseId: "TC_FEE_012",
        scenario: "Alphabetic string",
        orderTotal: "ABC"
    },
    {
        testCaseId: "TC_FEE_013",
        scenario: "Numeric string",
        orderTotal: "1500"
    },
    {
        testCaseId: "TC_FEE_014",
        scenario: "Null order value",
        orderTotal: null
    },
    {
        testCaseId: "TC_FEE_015",
        scenario: "Undefined order value",
        orderTotal: undefined
    },
    {
        testCaseId: "TC_FEE_016",
        scenario: "Not a number",
        orderTotal: NaN
    },
    {
        testCaseId: "TC_FEE_017",
        scenario: "Infinite order value",
        orderTotal: Infinity
    }
];

module.exports = invalidTradingFeeData;

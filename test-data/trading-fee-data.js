
const tradingFeeData = [
    {
        testCaseId: "TC_FEE_001",
        scenario: "EP - Minimum fee",
        orderTotal: 50,
        expectedFee: 1
    },
    {
        testCaseId: "TC_FEE_002",
        scenario: "EP - Standard fee",
        orderTotal: 1500,
        expectedFee: 7.5
    },
    {
        testCaseId: "TC_FEE_003",
        scenario: "EP - Maximum fee",
        orderTotal: 6000,
        expectedFee: 20
    },
    {
        testCaseId: "TC_FEE_004",
        scenario: "BVA - Below lower boundary",
        orderTotal: 199,
        expectedFee: 1
    },
    {
        testCaseId: "TC_FEE_005",
        scenario: "BVA - At lower boundary",
        orderTotal: 200,
        expectedFee: 1
    },
    {
        testCaseId: "TC_FEE_006",
        scenario: "BVA - Above lower boundary",
        orderTotal: 201,
        expectedFee: 1.005
    },
    {
        testCaseId: "TC_FEE_007",
        scenario: "BVA - Below upper boundary",
        orderTotal: 3999,
        expectedFee: 19.995
    },
    {
        testCaseId: "TC_FEE_008",
        scenario: "BVA - At upper boundary",
        orderTotal: 4000,
        expectedFee: 20
    },
    {
        testCaseId: "TC_FEE_009",
        scenario: "BVA - Above upper boundary",
        orderTotal: 4001,
        expectedFee: 20
    }
];

module.exports = tradingFeeData;

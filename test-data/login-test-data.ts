
export interface LoginTestData {
    testCaseId: string;
    scenario: string;
    username: string;
    password: string;
    expectedError: string;
}

export const invalidLoginData: LoginTestData[] = [
    {
        testCaseId: "TC_LOGIN_002",
        scenario: "Invalid username",
        username: "wronguser",
        password: "TradeFlow123",
        expectedError: "Invalid username or password."
    },
    {
        testCaseId: "TC_LOGIN_003",
        scenario: "Invalid password",
        username: "trader01",
        password: "wrong123",
        expectedError: "Invalid username or password."
    },
    {
        testCaseId: "TC_LOGIN_004",
        scenario: "Invalid username and password",
        username: "wronguser",
        password: "wrong123",
        expectedError: "Invalid username or password."
    },
    {
        testCaseId: "TC_LOGIN_011",
        scenario: "Username case sensitivity",
        username: "TRADER01",
        password: "TradeFlow123",
        expectedError: "Invalid username or password."
    },
    {
        testCaseId: "TC_LOGIN_012",
        scenario: "Password case sensitivity",
        username: "trader01",
        password: "tradeflow123",
        expectedError: "Invalid username or password."
    }
];

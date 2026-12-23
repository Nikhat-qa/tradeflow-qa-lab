
# TradeFlow - Trading Fee Test Cases

## 1. Module Information

- Application: TradeFlow
- Module: Order Management
- Feature: Trading Fee Calculation
- Testing Type: Functional and Business Logic Testing
- Test Design Techniques:
  - Equivalence Partitioning (EP)
  - Boundary Value Analysis (BVA)

## 2. Business Requirements

- BR_FEE_001: Standard trading fee is 0.5% of order value.
- BR_FEE_002: Minimum trading fee is $1.
- BR_FEE_003: Maximum trading fee is $20.

## 3. Test Objective

Verify that trading fees are calculated correctly
according to the defined business requirements.

## 4. Preconditions

- A valid positive order value is available.
- Trading fee business rules are configured.

## 5. Test Steps

1. Provide the order value from the test data.
2. Calculate the trading fee.
3. Verify the calculated fee against the expected fee.
4. Record the actual result and test status.

## 6. Test Cases

| Test Case ID | Requirement ID | Scenario | Order Value | Expected Fee | Actual Fee | Status |
|---|---|---|---:|---:|---|---|
| TC_FEE_001 | BR_FEE_002 | EP - Minimum fee | 50 | 1 | TBD | Not Run |
| TC_FEE_002 | BR_FEE_001 | EP - Standard fee | 1500 | 7.5 | TBD | Not Run |
| TC_FEE_003 | BR_FEE_003 | EP - Maximum fee | 6000 | 20 | TBD | Not Run |
| TC_FEE_004 | BR_FEE_002 | BVA - Below lower boundary | 199 | 1 | TBD | Not Run |
| TC_FEE_005 | BR_FEE_002 | BVA - At lower boundary | 200 | 1 | TBD | Not Run |
| TC_FEE_006 | BR_FEE_001 | BVA - Above lower boundary | 201 | 1.005 | TBD | Not Run |
| TC_FEE_007 | BR_FEE_001 | BVA - Below upper boundary | 3999 | 19.995 | TBD | Not Run |
| TC_FEE_008 | BR_FEE_003 | BVA - At upper boundary | 4000 | 20 | TBD | Not Run |
| TC_FEE_009 | BR_FEE_003 | BVA - Above upper boundary | 4001 | 20 | TBD | Not Run |

## 7. Test Coverage Summary

- Total Test Cases: 9
- Equivalence Partitioning: 3
- Boundary Value Analysis: 6

## 8. Scope and Limitations

- Business requirements are fictional and created
  for the TradeFlow portfolio project.
- Current tests validate local calculation logic.
- Currency rounding is not included at this stage.
- Invalid input validation will be covered separately.
- Application UI and API validation will be added later.

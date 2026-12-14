# TradeFlow QA Lab – Login Test Cases

## Module: User Authentication

### TC_LOGIN_001 – Successful Login

**Objective:** Verify that a registered user can log in with valid credentials.

**Preconditions:**
- User account exists.
- Application is accessible.

**Test Steps:**
1. Open the application.
2. Enter a valid username.
3. Enter a valid password.
4. Click Login.

**Expected Result:**
- User should log in successfully.
- Trading dashboard should be displayed.

**Priority:** High

**Test Type:** Positive Testing

---

### TC_LOGIN_002 – Invalid Password

**Objective:** Verify that login is rejected when an incorrect password is entered.

**Test Steps:**
1. Open the application.
2. Enter a valid username.
3. Enter an incorrect password.
4. Click Login.

**Expected Result:**
- Login should be rejected.
- An appropriate error message should appear.

**Priority:** High

**Test Type:** Negative Testing

---

### TC_LOGIN_003 – Empty Credentials

**Objective:** Verify login validation when both fields are empty.

**Test Steps:**
1. Open the application.
2. Leave username empty.
3. Leave password empty.
4. Click Login.

**Expected Result:**
- Login should be prevented.
- A required-field validation message should appear.

**Priority:** High

**Test Type:** Negative Testing
# Unit Test Cases for Backend Task Service

## Test Case ID
UT-BACKEND-001

## Test Case Description
Verify task creation with valid input.

## Preconditions
Backend service is running.

## Test Steps
1. Call createTask API with valid task data.
2. Verify response status is success.
3. Verify task is stored in database.

## Expected Results
Task is created successfully and stored.

## Postconditions
Cleanup created task from database.

---

## Test Case ID
UT-BACKEND-002

## Test Case Description
Verify task creation fails with invalid input.

## Preconditions
Backend service is running.

## Test Steps
1. Call createTask API with missing required fields.
2. Verify response status is error.

## Expected Results
Task creation is rejected with validation error.

## Postconditions
No data persisted.

---

## Notes
Tests implemented using Jest and supertest.

# Integration Test Cases for Task API

## Test Case ID
IT-TASKAPI-001

## Test Case Description
Verify task creation and retrieval through API.

## Preconditions
Backend and database are running.

## Test Steps
1. Call createTask API with valid data.
2. Call getTask API with created task ID.
3. Verify retrieved task matches created task.

## Expected Results
Task is created and retrieved successfully.

## Postconditions
Cleanup created task.

---

## Test Case ID
IT-TASKAPI-002

## Test Case Description
Verify task update and status change.

## Preconditions
Backend and database are running.

## Test Steps
1. Create a task.
2. Update task status via API.
3. Retrieve task and verify status update.

## Expected Results
Task status is updated correctly.

## Postconditions
Cleanup updated task.

---

## Notes
Tests implemented using Jest and supertest.

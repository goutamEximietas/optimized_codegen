# Frontend Testing Strategy

## Overview
This document outlines the testing strategy for the frontend application, covering unit, integration, and end-to-end (E2E) testing.

## Unit Testing
- Use Jest and React Testing Library for testing React components and utility functions.
- Aim for at least 80% code coverage.
- Mock API calls and external dependencies.

## Integration Testing
- Test interactions between components and services.
- Use Jest with React Testing Library.

## End-to-End Testing
- Use Playwright for E2E tests simulating user interactions.
- Test critical user flows such as login, order submission, and order tracking.

## Test Organization
- Unit and integration tests located in `src/tests/unit` and `src/tests/integration`.
- E2E tests located in `src/tests/e2e`.

## Running Tests
- `npm run test` for unit and integration tests.
- `npx playwright test` for E2E tests.

## Continuous Integration
- Integrate tests into CI pipeline to run on every pull request.

# Frontend Documentation

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Use `npm run dev` to start the development server.
4. Run `npm run test` for unit and integration tests.
5. Use `npx playwright test` for end-to-end tests.

## API Usage
- All API calls are made to `/api/v1` endpoints.
- Authentication tokens (OAuth2 access tokens) are attached in the `Authorization` header.
- API errors are handled centrally with user-friendly messages.
- Rate limiting is implemented on the frontend to avoid excessive requests.

## Authentication Flows
- OAuth2 login via `/auth/login` endpoint.
- JWT tokens are stored in localStorage.
- Token refresh handled automatically before expiry via `/auth/refresh`.
- On token expiration or refresh failure, user is logged out.

## Related Documentation
- [Frontend Architecture](frontend-architecture.md)
- [Authentication Integration](auth-integration.md)
- [Testing Strategy](testing-strategy.md)

## Additional Notes
- Follow coding standards and best practices.
- Use ESLint and Prettier for code quality.
- Refer to component and service documentation for detailed usage.

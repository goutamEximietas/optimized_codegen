# Authentication Flow

## OAuth2 and JWT

### Login
- User initiates login via OAuth2 authorization code flow.
- Frontend redirects to authorization server.
- Upon successful login, frontend receives authorization code.
- Exchange authorization code for access and refresh tokens.

### Token Storage
- Store access and refresh tokens securely (e.g., HttpOnly cookies or secure storage).

### Token Refresh
- Automatically refresh access tokens using refresh tokens before expiration.

### Logout
- Clear tokens and user session on logout.

### API Requests
- Attach access token in `Authorization` header.
- Handle 401 Unauthorized responses by triggering token refresh or logout.

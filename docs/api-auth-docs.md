# API and Authentication Documentation

## API Endpoints

### Orders
- `POST /api/v1/orders`
  - Submit a new order.
  - Request body: `{ itemId: string, quantity: number, customerName: string, address: string }`
  - Requires `Authorization: Bearer <token>` header.

- `GET /api/v1/orders/{orderId}`
  - Retrieve order details.
  - Requires `Authorization: Bearer <token>` header.
  - RBAC enforced: only users with appropriate roles can access.

### Inventory
- `GET /api/v1/inventory/{itemId}`
  - Get inventory availability for an item.
  - Requires `Authorization: Bearer <token>` header.
  - Rate limited on frontend to avoid excessive calls.

## Authentication

- OAuth2 login via `/api/v1/auth/login` with username and password.
- Tokens returned: `access_token`, `refresh_token`, `expires_in`.
- Tokens stored in localStorage.
- Access token attached to API requests in `Authorization` header.
- Token refresh via `/api/v1/auth/refresh` using refresh token.
- Automatic token refresh handled by frontend service.
- On refresh failure, user is logged out.

## Error Handling

- API errors are handled centrally with user-friendly messages.
- Common HTTP status codes handled: 400, 401, 403, 404, 429, 500.

## Rate Limiting

- Frontend uses a RateLimiter utility to control API request frequency.

# OrderStatusTracker Component

## Description

This component displays the status of an order fetched from the `/api/v1/orders/{orderId}` endpoint.

## Features
- Fetches order status on mount and when `orderId` changes
- Enforces RBAC: only users with 'admin' or 'viewer' roles can view
- Displays loading, error, and access denied states

## Usage

```jsx
<OrderStatusTracker orderId="12345" />
```

## API Integration

- GET request to `/api/v1/orders/{orderId}`
- Requires OAuth2 JWT token

## RBAC

- Checks user roles from AuthProvider context

## Error Handling

- Handles API errors and network failures

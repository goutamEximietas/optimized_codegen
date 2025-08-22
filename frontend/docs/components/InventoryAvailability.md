# InventoryAvailability Component

## Description

Displays inventory availability for a given item using the `/api/v1/inventory/{itemId}` endpoint.

## Features
- Fetches availability data with rate limiting retry logic
- Displays loading, error, and retry messages

## Usage

```jsx
<InventoryAvailability itemId="item123" />
```

## API Integration

- GET request to `/api/v1/inventory/{itemId}`
- Requires OAuth2 JWT token

## Rate Limiting

- Implements exponential backoff retry on 429 status

## Error Handling

- Handles API errors and network failures

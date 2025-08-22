# OrderSubmissionForm Component

## Description

This component provides a form UI for submitting new orders to the backend API.

## Features
- Form fields for item name and quantity
- Client-side validation for required fields and positive quantity
- Integration with `/api/v1/orders` POST endpoint
- OAuth2 authentication token included in API requests
- Displays success and error messages

## Usage

Import and use the component within an authenticated context:

```jsx
import OrderSubmissionForm from '../components/OrderSubmissionForm';

function SomePage() {
  return <OrderSubmissionForm />;
}
```

## API Integration

- Uses Axios instance configured with OAuth2 JWT tokens
- POST request to `/api/v1/orders` with JSON body `{ item: string, quantity: number }`

## Authentication

- Requires valid OAuth2 access token from AuthProvider context
- Automatically includes token in request headers

## Testing

- Covered by unit tests using Jest and React Testing Library

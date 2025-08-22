# Frontend Architecture and Technology Stack

## Framework
- React 18 with functional components and hooks for building user interfaces.

## State Management
- Redux Toolkit for global state management to handle complex state logic.

## Styling
- Tailwind CSS for utility-first styling approach enabling rapid UI development.

## Build Tools
- Vite for fast development server and optimized build process.

## Testing Tools
- Jest for unit testing React components and utility functions.
- React Testing Library for component testing.
- Playwright for end-to-end testing.

## Authentication Handling
- OAuth2 for user authentication flows.
- JWT for session management and API authorization.

## Rate Limiting
- Frontend rate limiting implemented using a custom RateLimiter utility to control API request frequency.

## Error Handling
- Centralized error handling utility to provide consistent user feedback on API errors.

## Directory Structure Overview
```
/src
  /components  # Reusable UI components
  /services    # API service calls and authentication logic
  /utils       # Utility functions and helpers
/docs          # Documentation files
```

## Additional Notes
- ESLint and Prettier for code quality and formatting.
- Axios for HTTP requests with interceptors for token handling.
- Error boundary components for robust error handling.

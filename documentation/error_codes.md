# Error Codes

This document catalogs error codes and their descriptions used across backend services.

| Code | Description |
|------|-------------|
| 400  | Bad Request - Invalid input data |
| 401  | Unauthorized - Authentication failed |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource not found |
| 409  | Conflict - Duplicate resource or conflict |
| 500  | Internal Server Error - Unexpected error |

---

Services should return errors in the standardized JSON format including traceId for correlation.
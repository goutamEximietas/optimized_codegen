# API Usage Guide

## Overview
This document describes how the frontend interacts with backend APIs.

## Endpoints
- **Order Submission:** POST `/api/v1/orders`
- **Order Status:** GET `/api/v1/orders/{orderId}`
- **Inventory Availability:** GET `/api/v1/inventory/{itemId}`

## Authentication
- All API calls require OAuth2 access tokens (JWT).
- Tokens must be included in the `Authorization` header as `Bearer <token>`.

## Error Handling
- Handle HTTP status codes for errors and rate limiting.
- Display user-friendly messages on the UI.

## Rate Limiting
- Implement retry logic with exponential backoff for rate-limited requests.

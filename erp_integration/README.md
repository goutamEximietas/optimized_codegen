# ERP Integration Service

## Overview
This service integrates with an external SOAP ERP system using legacy authentication and provides data synchronization capabilities.

## Technologies
- GoLang
- gosoap SOAP client
- Circuit breaker pattern with gobreaker

## Setup
1. Configure SOAP endpoint URL and credentials in environment or config.
2. Build the service: `go build -o erp_integration ./...`
3. Run the service.

## Usage
- Use the ERPService to synchronize data with the ERP system.

## Testing
- Unit and integration tests included.
- Run tests with: `go test ./...`

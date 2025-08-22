# Validation Service

## Overview
This service provides validation logic for incoming data formats (JSON, CSV, Avro) and semantic validation against a product catalogue.

## Validators
- JSONValidator: Validates JSON format.
- CSVValidator: Validates CSV format.
- AvroValidator: Validates Avro binary data against a schema.
- SemanticValidator: Validates product IDs against a mock catalogue.

## Usage
- Call the respective validator's `validate_format` method with the data.
- For AvroValidator, provide the Avro schema as a string.
- Use SemanticValidator to validate product IDs in order items.

## Testing
- Unit tests are located in the `tests` directory.
- Run tests with:
  ```
  pytest
  ```

## Error Handling
- Validators raise `ValueError` on invalid data.

---

Created by SeniorBackendDeveloper for task BE-105.
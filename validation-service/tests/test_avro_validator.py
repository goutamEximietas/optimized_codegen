import pytest
from validation_service.validators.avro_validator import AvroValidator

# Sample Avro schema and data for testing
schema_str = '''{
  "type": "record",
  "name": "Order",
  "fields": [
    {"name": "customerId", "type": "string"},
    {"name": "items", "type": {"type": "array", "items": {
      "name": "OrderItem",
      "type": "record",
      "fields": [
        {"name": "productId", "type": "string"},
        {"name": "quantity", "type": "int"}
      ]
    }}}
  ]
}'''

valid_avro_data = b'\x16\x06cust123\x04\x06prod1\x04\x02'
invalid_avro_data = b'\x16\x06cust123\x04\x06prod1'

def test_valid_avro():
    result = AvroValidator.validate_format(valid_avro_data, schema_str)
    assert result["customerId"] == "cust123"

def test_invalid_avro():
    with pytest.raises(ValueError):
        AvroValidator.validate_format(invalid_avro_data, schema_str)

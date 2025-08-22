import pytest
from validation_service.validators.json_validator import JSONValidator

valid_json = '{"customerId": "cust123", "items": [{"productId": "prod1", "quantity": 2}]}'
invalid_json = '{"customerId": "cust123", "items": [{"productId": "prod1", "quantity": 2}'


def test_valid_json():
    result = JSONValidator.validate_format(valid_json)
    assert result["customerId"] == "cust123"

def test_invalid_json():
    with pytest.raises(ValueError):
        JSONValidator.validate_format(invalid_json)

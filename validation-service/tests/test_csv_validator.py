import pytest
from validation_service.validators.csv_validator import CSVValidator

valid_csv = "productId,quantity\nprod1,2\nprod2,3"
invalid_csv = "productId;quantity\nprod1;2\nprod2;3"

def test_valid_csv():
    result = CSVValidator.validate_format(valid_csv)
    assert len(result) == 2

def test_invalid_csv():
    with pytest.raises(ValueError):
        CSVValidator.validate_format(invalid_csv)

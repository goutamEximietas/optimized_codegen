import pytest
from validation_service.validators.semantic_validator import SemanticValidator

valid_items = [{"productId": "prod1"}, {"productId": "prod2"}]
invalid_items = [{"productId": "prod1"}, {"productId": "unknown"}]

def test_valid_semantic():
    assert SemanticValidator.validate_order_items(valid_items) is True

def test_invalid_semantic():
    assert SemanticValidator.validate_order_items(invalid_items) is False

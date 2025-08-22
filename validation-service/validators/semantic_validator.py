class SemanticValidator:
    # Mock catalogue data
    catalogue = {
        "prod1": {"name": "Product 1", "category": "Category A"},
        "prod2": {"name": "Product 2", "category": "Category B"},
    }

    @staticmethod
    def validate_product(product_id: str) -> bool:
        return product_id in SemanticValidator.catalogue

    @staticmethod
    def validate_order_items(items: list) -> bool:
        for item in items:
            if not SemanticValidator.validate_product(item.get("productId")):
                return False
        return True

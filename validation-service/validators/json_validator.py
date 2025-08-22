import json
from typing import Any

class JSONValidator:
    @staticmethod
    def validate_format(data: str) -> Any:
        try:
            parsed = json.loads(data)
            return parsed
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON format: {str(e)}")

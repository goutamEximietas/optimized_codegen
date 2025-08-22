import csv
import io
from typing import List, Dict

class CSVValidator:
    @staticmethod
    def validate_format(data: str) -> List[Dict[str, str]]:
        try:
            f = io.StringIO(data)
            reader = csv.DictReader(f)
            rows = [row for row in reader]
            return rows
        except Exception as e:
            raise ValueError(f"Invalid CSV format: {str(e)}")

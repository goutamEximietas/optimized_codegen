import io
import avro.schema
import avro.io

class AvroValidator:
    @staticmethod
    def validate_format(data: bytes, schema_str: str) -> dict:
        try:
            schema = avro.schema.parse(schema_str)
            bytes_reader = io.BytesIO(data)
            decoder = avro.io.BinaryDecoder(bytes_reader)
            reader = avro.io.DatumReader(schema)
            record = reader.read(decoder)
            return record
        except Exception as e:
            raise ValueError(f"Invalid Avro format: {str(e)}")

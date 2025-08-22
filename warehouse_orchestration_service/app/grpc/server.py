import grpc
from concurrent import futures
import time
import logging

import telemetry_pb2
import telemetry_pb2_grpc

class TelemetryServiceServicer(telemetry_pb2_grpc.TelemetryServiceServicer):
    def SendTelemetry(self, request, context):
        logging.info(f"Received telemetry from device {request.device_id}: {request.data}")
        # TODO: Process telemetry data
        return telemetry_pb2.TelemetryResponse(success=True, message="Telemetry received")

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    telemetry_pb2_grpc.add_TelemetryServiceServicer_to_server(TelemetryServiceServicer(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    logging.info("gRPC server started on port 50051")
    try:
        while True:
            time.sleep(86400)
    except KeyboardInterrupt:
        server.stop(0)

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    serve()

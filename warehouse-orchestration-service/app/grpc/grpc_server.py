import grpc
from concurrent import futures
import time
import logging

logger = logging.getLogger("warehouse-orchestration")

# Import generated classes
# import iot_pb2
# import iot_pb2_grpc

class IoTServiceServicer:  # iot_pb2_grpc.IoTServiceServicer
    def __init__(self):
        pass

    # Implement gRPC methods here


def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    # iot_pb2_grpc.add_IoTServiceServicer_to_server(IoTServiceServicer(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    logger.info("gRPC server started on port 50051")
    try:
        while True:
            time.sleep(86400)
    except KeyboardInterrupt:
        server.stop(0)

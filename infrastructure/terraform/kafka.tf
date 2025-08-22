resource "aws_msk_cluster" "task_management_kafka" {
  cluster_name           = "task-management-kafka"
  kafka_version          = "2.8.1"
  number_of_broker_nodes = 3

  broker_node_group_info {
    instance_type   = "kafka.m5.large"
    client_subnets  = var.subnet_ids
    ebs_volume_size = 1000
  }

  encryption_info {
    encryption_in_transit {
      client_broker = "TLS"
      in_cluster    = true
    }
  }

  configuration_info {
    arn      = aws_msk_configuration.task_management_kafka_config.arn
    revision = aws_msk_configuration.task_management_kafka_config.latest_revision
  }

  enhanced_monitoring = "PER_BROKER"
}

resource "aws_msk_configuration" "task_management_kafka_config" {
  name          = "task-management-kafka-config"
  kafka_versions = ["2.8.1"]
  server_properties = <<PROPERTIES
log.retention.hours=168
log.retention.bytes=1073741824
log.segment.bytes=1073741824
PROPERTIES
}

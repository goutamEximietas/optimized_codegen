# Logging Architecture and Configuration

This directory contains configuration and documentation for Fluent Bit agents and ELK stack integration.

## Overview
- Fluent Bit is used as a lightweight log forwarder deployed as a DaemonSet in Kubernetes.
- Logs are forwarded to an ELK stack (Elasticsearch, Logstash, Kibana) for storage and analysis.
- Retention policy: 180 days hot storage, 7 years cold storage with immutability enabled.

## Fluent Bit Configuration
- Configured to collect container logs from /var/log/containers.
- Filters and parsers applied for structured logging.
- Output plugin configured for Elasticsearch.

## ELK Stack Setup
- Elasticsearch configured with index lifecycle management for retention and immutability.
- Logstash pipelines for processing logs.
- Kibana dashboards for visualization.

## Setup Instructions
1. Deploy Fluent Bit DaemonSet with provided config.
2. Configure ELK stack with retention policies.
3. Verify logs are ingested and stored correctly.

## Testing
- Use kubectl logs to verify Fluent Bit logs.
- Check Elasticsearch indices and lifecycle policies.
- Validate immutability settings.

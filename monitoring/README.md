# Monitoring and Alerting

This directory contains configuration files for Prometheus, Grafana, and Alertmanager.

## Overview
- Prometheus is used for metrics collection with exporters.
- Grafana dashboards visualize application and infrastructure metrics.
- Alertmanager handles alert routing and notifications.

## Prometheus Configuration
- Scrape configs for task-service and Kubernetes components.

## Grafana Dashboards
- JSON files for task-service metrics and cluster health.

## Alertmanager
- Alert rules for CPU, memory, pod health, and custom application alerts.

## Setup Instructions
1. Deploy Prometheus with provided scrape configs.
2. Import Grafana dashboards.
3. Configure Alertmanager with routing and receivers.

## Testing
- Verify metrics in Prometheus UI.
- Check dashboards in Grafana.
- Trigger alerts and verify notifications.

package main

import (
	"github.com/gin-gonic/gin"
	"github.com/sirupsen/logrus"
	"github.com/taskmanagement/inventory-management-service/internal/handler"
	"github.com/taskmanagement/inventory-management-service/internal/kafka"
	"github.com/taskmanagement/inventory-management-service/internal/service"
	"os"
)

func main() {
	logrus.Info("Starting Inventory Management Service...")

	// Initialize Kafka
	kafkaReader := kafka.NewKafkaReader("inventory-reserved", "inventory-group")
	kafkaWriter := kafka.NewKafkaWriter("inventory-updates")

	// Initialize service
	inventoryService := service.NewInventoryService(kafkaWriter)

	// Start Kafka consumer in a goroutine
	go kafkaReader.Consume(inventoryService.HandleInventoryReserved)

	// Setup Gin router
	r := gin.Default()

	// Setup handlers
	h := handler.NewHandler(inventoryService)

	// Define routes
	r.GET("/api/v1/inventory/:itemId", h.GetInventoryItem)
	r.POST("/api/v1/admin/inventory/adjustments", h.AdjustInventory)

	// Start server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	logrus.Infof("Listening on port %s", port)
	r.Run(":" + port)
}

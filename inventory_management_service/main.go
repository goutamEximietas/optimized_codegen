package main

import (
	"inventory_management_service/config"
	"inventory_management_service/internal/handler"
	"inventory_management_service/internal/service"
	"log"

	"github.com/gin-gonic/gin"
)

func main() {
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("Failed to load config: %v", err)
	}

	service := service.NewInventoryService(cfg)
	router := gin.Default()

	handler.RegisterRoutes(router, service)

	if err := router.Run(cfg.ServerAddress); err != nil {
		log.Fatalf("Failed to run server: %v", err)
	}
}

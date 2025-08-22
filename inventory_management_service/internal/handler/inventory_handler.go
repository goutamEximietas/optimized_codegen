package handler

import (
	"inventory_management_service/internal/service"
	"net/http"

	"github.com/gin-gonic/gin"
)

type InventoryHandler struct {
	service *service.InventoryService
}

func NewInventoryHandler(service *service.InventoryService) *InventoryHandler {
	return &InventoryHandler{service: service}
}

func (h *InventoryHandler) GetInventory(c *gin.Context) {
	productCode := c.Param("productCode")
	quantity, err := h.service.GetInventory(c.Request.Context(), productCode)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"productCode": productCode, "quantity": quantity})
}

func (h *InventoryHandler) SetInventory(c *gin.Context) {
	var req struct {
		ProductCode string `json:"productCode" binding:"required"`
		Quantity    int    `json:"quantity" binding:"required"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if err := h.service.SetInventory(c.Request.Context(), req.ProductCode, req.Quantity); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Inventory updated"})
}

func RegisterRoutes(router *gin.Engine, service *service.InventoryService) {
	handler := NewInventoryHandler(service)
	v1 := router.Group("/api/v1/inventory")
	{
		v1.GET(":productCode", handler.GetInventory)
		v1.POST("", handler.SetInventory)
	}
}

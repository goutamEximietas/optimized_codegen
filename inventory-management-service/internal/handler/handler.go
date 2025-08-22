package handler

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/sirupsen/logrus"
	"github.com/taskmanagement/inventory-management-service/internal/model"
	"github.com/taskmanagement/inventory-management-service/internal/service"
)

type Handler struct {
	service *service.InventoryService
}

func NewHandler(service *service.InventoryService) *Handler {
	return &Handler{service: service}
}

func (h *Handler) GetInventoryItem(c *gin.Context) {
	traceId := c.GetHeader("X-Trace-Id")
	if traceId == "" {
		traceId = time.Now().Format(time.RFC3339Nano)
	}
	itemId := c.Param("itemId")
	logrus.Infof("[%s] GetInventoryItem called for itemId: %s", traceId, itemId)

	item, err := h.service.GetInventoryItem(itemId, traceId)
	if err != nil {
		logrus.Errorf("[%s] Error getting inventory item: %v", traceId, err)
		c.JSON(http.StatusNotFound, gin.H{"errorCode": "NotFound", "message": err.Error(), "traceId": traceId})
		return
	}
	c.JSON(http.StatusOK, item)
}

func (h *Handler) AdjustInventory(c *gin.Context) {
	traceId := c.GetHeader("X-Trace-Id")
	if traceId == "" {
		traceId = time.Now().Format(time.RFC3339Nano)
	}
	var req model.InventoryAdjustmentRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		logrus.Errorf("[%s] Invalid adjustment request: %v", traceId, err)
		c.JSON(http.StatusBadRequest, gin.H{"errorCode": "BadRequest", "message": err.Error(), "traceId": traceId})
		return
	}

	resp, err := h.service.AdjustInventory(req, traceId)
	if err != nil {
		logrus.Errorf("[%s] Error adjusting inventory: %v", traceId, err)
		c.JSON(http.StatusInternalServerError, gin.H{"errorCode": "InternalError", "message": err.Error(), "traceId": traceId})
		return
	}
	c.JSON(http.StatusOK, resp)
}

package handler

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/taskmanagement/inventory-management-service/internal/model"
	"github.com/taskmanagement/inventory-management-service/internal/service"
)

type mockInventoryService struct{}

func (m *mockInventoryService) GetInventoryItem(itemId string, traceId string) (model.InventoryItem, error) {
	if itemId == "item1" {
		return model.InventoryItem{ItemID: "item1", ProductID: "prod1", QuantityAvailable: 10}, nil
	}
	return model.InventoryItem{}, errNotFound
}

func (m *mockInventoryService) AdjustInventory(req model.InventoryAdjustmentRequest, traceId string) (model.InventoryAdjustmentResponse, error) {
	return model.InventoryAdjustmentResponse{Success: true, Message: "Adjusted"}, nil
}

var errNotFound = gin.Error{
	Err:  gin.ErrorTypePublic,
}

func TestGetInventoryItem(t *testing.T) {
	gin.SetMode(gin.TestMode)
	h := NewHandler(&mockInventoryService{})

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/inventory/item1", nil)
	w := httptest.NewRecorder()

	h.GetInventoryItem(&gin.Context{
		Request: req,
		Writer:  w,
	})

	// Using Gin's router for proper context
	r := gin.Default()
	r.GET("/api/v1/inventory/:itemId", h.GetInventoryItem)

	req2, _ := http.NewRequest(http.MethodGet, "/api/v1/inventory/item1", nil)
	w2 := httptest.NewRecorder()
	r.ServeHTTP(w2, req2)

	assert.Equal(t, http.StatusOK, w2.Code)
}

func TestAdjustInventory(t *testing.T) {
	gin.SetMode(gin.TestMode)
	h := NewHandler(&mockInventoryService{})

	adjReq := model.InventoryAdjustmentRequest{
		Adjustments: []model.InventoryAdjustment{{ItemID: "item1", Adjustment: 5}},
	}
	jsonValue, _ := json.Marshal(adjReq)

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/admin/inventory/adjustments", bytes.NewBuffer(jsonValue))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	h.AdjustInventory(&gin.Context{
		Request: req,
		Writer:  w,
	})

	// Using Gin's router for proper context
	r := gin.Default()
	r.POST("/api/v1/admin/inventory/adjustments", h.AdjustInventory)

	req2, _ := http.NewRequest(http.MethodPost, "/api/v1/admin/inventory/adjustments", bytes.NewBuffer(jsonValue))
	req2.Header.Set("Content-Type", "application/json")
	w2 := httptest.NewRecorder()
	r.ServeHTTP(w2, req2)

	assert.Equal(t, http.StatusOK, w2.Code)
}

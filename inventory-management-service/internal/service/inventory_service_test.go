package service

import (
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/taskmanagement/inventory-management-service/internal/kafka"
	"github.com/taskmanagement/inventory-management-service/internal/model"
)

type mockKafkaWriter struct {
	writtenMessages []string
}

func (m *mockKafkaWriter) WriteMessage(traceId string, topic string, message string) error {
	m.writtenMessages = append(m.writtenMessages, message)
	return nil
}

func TestAdjustInventory(t *testing.T) {
	mockWriter := &mockKafkaWriter{}
	service := NewInventoryService((*kafka.KafkaWriter)(nil))
	service.kafkaWriter = (*kafka.KafkaWriter)(mockWriter)

	req := model.InventoryAdjustmentRequest{
		Adjustments: []model.InventoryAdjustment{
			{ItemID: "item1", Adjustment: 10},
		},
	}

	resp, err := service.AdjustInventory(req, "trace-123")
	assert.NoError(t, err)
	assert.True(t, resp.Success)
}

func TestGetInventoryItem(t *testing.T) {
	service := NewInventoryService(nil)
	service.inventory["item1"] = model.InventoryItem{
		ItemID:           "item1",
		ProductID:        "prod1",
		QuantityAvailable: 5,
	}

	item, err := service.GetInventoryItem("item1", "trace-456")
	assert.NoError(t, err)
	assert.Equal(t, "item1", item.ItemID)
}

func TestGetInventoryItemNotFound(t *testing.T) {
	service := NewInventoryService(nil)
	_, err := service.GetInventoryItem("unknown", "trace-789")
	assert.Error(t, err)
}

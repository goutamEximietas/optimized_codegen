package tests

import (
	"context"
	"testing"

	"inventory_management_service/internal/service"

	"github.com/go-redis/redis/v8"
	"github.com/stretchr/testify/assert"
)

func TestInventoryService_SetAndGetInventory(t *testing.T) {
	cfg := &service.Config{
		RedisAddr: "localhost:6379",
		RedisPassword: "",
		RedisDB: 0,
	}
	service := service.NewInventoryService(cfg)

	ctx := context.Background()
	productCode := "P001"
	quantity := 100

	err := service.SetInventory(ctx, productCode, quantity)
	assert.NoError(t, err)

	got, err := service.GetInventory(ctx, productCode)
	assert.NoError(t, err)
	assert.Equal(t, quantity, got)
}

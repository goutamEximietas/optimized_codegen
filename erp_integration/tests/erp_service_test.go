package tests

import (
	"context"
	"errors"
	"testing"

	"erp_integration/client"
	"erp_integration/service"

	"github.com/stretchr/testify/assert"
)

type mockSOAPClient struct {
	callFunc func(ctx context.Context, action string, params interface{}) (interface{}, error)
}

func (m *mockSOAPClient) Call(ctx context.Context, action string, params interface{}) (interface{}, error) {
	return m.callFunc(ctx, action, params)
}

func TestSyncData_Success(t *testing.T) {
	mockClient := &mockSOAPClient{
		callFunc: func(ctx context.Context, action string, params interface{}) (interface{}, error) {
			return "success", nil
		},
	}
	service := service.NewERPService(mockClient)

	result, err := service.SyncData(context.Background(), "TestAction", nil)
	assert.NoError(t, err)
	assert.Equal(t, "success", result)
}

func TestSyncData_Failure(t *testing.T) {
	mockClient := &mockSOAPClient{
		callFunc: func(ctx context.Context, action string, params interface{}) (interface{}, error) {
			return nil, errors.New("failure")
		},
	}
	service := service.NewERPService(mockClient)

	result, err := service.SyncData(context.Background(), "TestAction", nil)
	assert.Error(t, err)
	assert.Nil(t, result)
}

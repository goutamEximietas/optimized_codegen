package api_key

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestAPIKeyManager(t *testing.T) {
	manager := NewAPIKeyManager()
	manager.AddKey("key1", "admin")

	role, err := manager.ValidateKey("key1")
	assert.NoError(t, err)
	assert.Equal(t, "admin", role)

	_, err = manager.ValidateKey("invalid")
	assert.Error(t, err)
}

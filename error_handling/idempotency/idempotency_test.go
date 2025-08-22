package idempotency

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestIdempotencyStore(t *testing.T) {
	store := NewIdempotencyStore()
	key := "key1"

	assert.False(t, store.IsProcessed(key))
	store.MarkProcessed(key)
	assert.True(t, store.IsProcessed(key))
}

package dlq

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestDLQ(t *testing.T) {
	dlq := NewDLQ()
	dlq.Add("message1")
	dlq.Add("message2")

	msgs := dlq.GetAll()
	assert.Len(t, msgs, 2)
	assert.Contains(t, msgs, "message1")
	assert.Contains(t, msgs, "message2")
}

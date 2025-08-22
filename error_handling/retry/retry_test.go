package retry

import (
	"errors"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
)

func TestRetry_Success(t *testing.T) {
	count := 0
	err := Retry(3, 10*time.Millisecond, func() error {
		count++
		if count < 2 {
			return errors.New("fail")
		}
		return nil
	})
	assert.NoError(t, err)
	assert.Equal(t, 2, count)
}

func TestRetry_Failure(t *testing.T) {
	err := Retry(3, 10*time.Millisecond, func() error {
		return errors.New("fail")
	})
	assert.Error(t, err)
}

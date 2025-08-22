package circuitbreaker

import (
	"errors"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestCircuitBreaker(t *testing.T) {
	InitCircuitBreaker()

	count := 0
	fn := func() (interface{}, error) {
		count++
		if count <= 3 {
			return nil, errors.New("fail")
		}
		return "success", nil
	}

	for i := 0; i < 5; i++ {
		_, err := Execute(fn)
		if i < 3 {
			assert.Error(t, err)
		} else {
			assert.NoError(t, err)
		}
	}
}

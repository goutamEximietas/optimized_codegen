package rbac

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
)

func TestRBACMiddleware(t *testing.T) {
	gin.SetMode(gin.TestMode)
	middleware := RBACMiddleware("admin")

	router := gin.New()
	router.Use(func(c *gin.Context) {
		c.Set("claims", map[string]interface{}{
			"roles": []interface{}{"admin"},
		})
		c.Next()
	})
	router.Use(middleware)
	router.GET("/protected", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"message": "success"})
	})

	// Test access granted
	req1 := httptest.NewRequest("GET", "/protected", nil)
	w1 := httptest.NewRecorder()
	router.ServeHTTP(w1, req1)
	assert.Equal(t, http.StatusOK, w1.Code)

	// Test access denied
	router.Use(func(c *gin.Context) {
		c.Set("claims", map[string]interface{}{
			"roles": []interface{}{"user"},
		})
		c.Next()
	})
	req2 := httptest.NewRequest("GET", "/protected", nil)
	w2 := httptest.NewRecorder()
	router.ServeHTTP(w2, req2)
	assert.Equal(t, http.StatusForbidden, w2.Code)
}

package config

import (
	"github.com/spf13/viper"
)

type Config struct {
	KafkaBrokers   []string
	RedisAddr      string
	RedisPassword  string
	RedisDB        int
	ServerAddress  string
}

func LoadConfig() (*Config, error) {
	viper.SetConfigName("config")
	viper.SetConfigType("yaml")
	viper.AddConfigPath(".")

	if err := viper.ReadInConfig(); err != nil {
		return nil, err
	}

	cfg := &Config{
		KafkaBrokers:  viper.GetStringSlice("kafka.brokers"),
		RedisAddr:     viper.GetString("redis.addr"),
		RedisPassword: viper.GetString("redis.password"),
		RedisDB:       viper.GetInt("redis.db"),
		ServerAddress: viper.GetString("server.address"),
	}

	return cfg, nil
}

package config

import (
	"fmt"
	"time"

	"github.com/spf13/viper"
)

const (
	DEFAULT_CARD_GAME_API       = "https://opensource.aoe.com/the-card-game-data"
	DEFAULT_FRONTEND_PORT       = "3000"
	DEFAULT_HTTP_CLIENT_TIMEOUT = 10 * time.Second
	DEFAULT_PORT                = "8080"
	ENV_FILE_PATH               = "../.env"
)

type Config struct {
	AllowedOrigins    []string
	CardGameAPI       string
	HttpClientTimeout time.Duration
	Port              string
}

func Load() (*Config, error) {
	v := viper.New()

	v.SetConfigFile(ENV_FILE_PATH)
	v.SetConfigType("env")

	err := v.ReadInConfig()
	if err != nil {
		return nil, err
	}

	v.SetDefault("BACKEND_PORT", DEFAULT_PORT)
	v.SetDefault("CARD_GAME_API", DEFAULT_CARD_GAME_API)
	v.SetDefault("FRONTEND_PORT", DEFAULT_FRONTEND_PORT)

	return &Config{
		AllowedOrigins:    []string{fmt.Sprintf("http://localhost:%s", v.GetString("FRONTEND_PORT"))},
		CardGameAPI:       v.GetString("CARD_GAME_API"),
		HttpClientTimeout: DEFAULT_HTTP_CLIENT_TIMEOUT,
		Port:              v.GetString("BACKEND_PORT"),
	}, nil
}

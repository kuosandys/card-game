package config

import (
	"time"

	"github.com/spf13/viper"
)

const (
	ENV_FILE_PATH               = "../.env"
	DEFAULT_CARD_GAME_API       = "https://opensource.aoe.com/the-card-game-data"
	DEFAULT_HTTP_CLIENT_TIMEOUT = 10 * time.Second
	DEFAULT_PORT                = "8080"
)

type Config struct {
	CardGameAPI       string
	HttpClientTimeout time.Duration
	Port              string
}

func Load() (*Config, error) {
	v := viper.New()

	v.SetConfigFile(ENV_FILE_PATH)
	v.SetConfigType("env")

	_ = v.ReadInConfig()

	v.SetDefault("CARD_GAME_API", DEFAULT_CARD_GAME_API)
	v.SetDefault("BACKEND_PORT", DEFAULT_PORT)

	return &Config{
		CardGameAPI:       v.GetString("CARD_GAME_API"),
		HttpClientTimeout: DEFAULT_HTTP_CLIENT_TIMEOUT,
		Port:              v.GetString("BACKEND_PORT"),
	}, nil
}

package config

import (
	"fmt"
	"time"

	"github.com/spf13/viper"
)

const (
	DEFAULT_CARD_GAME_API       = ""
	DEFAULT_FRONTEND_URL        = "http://localhost:3000"
	DEFAULT_HTTP_CLIENT_TIMEOUT = 10 * time.Second
	DEFAULT_PORT                = "8080"
)

type Config struct {
	AllowedOrigins    []string
	CardGameAPI       string
	HttpClientTimeout time.Duration
	Port              string
}

func Load() (*Config, error) {
	v := viper.New()

	v.SetDefault("PORT", DEFAULT_PORT)
	v.SetDefault("CARD_GAME_API", DEFAULT_CARD_GAME_API)
	v.SetDefault("FRONTEND_URL", DEFAULT_FRONTEND_URL)

	v.AutomaticEnv()

	fmt.Println(v.GetString("PORT"))
	fmt.Println(v.GetString("FRONTEND_URL"))
	fmt.Println(v.GetString("CARD_GAME_API"))

	return &Config{
		AllowedOrigins:    []string{v.GetString("FRONTEND_URL")},
		CardGameAPI:       v.GetString("CARD_GAME_API"),
		HttpClientTimeout: DEFAULT_HTTP_CLIENT_TIMEOUT,
		Port:              v.GetString("PORT"),
	}, nil
}

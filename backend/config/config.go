package config

import (
	"github.com/spf13/viper"
)

type Config struct {
	Port        string
	CardGameAPI string
}

func Load() (*Config, error) {
	v := viper.New()

	v.SetConfigFile("../.env")
	v.SetConfigType("env")

	_ = v.ReadInConfig()

	v.SetDefault("BACKEND_PORT", "8080")
	v.SetDefault("CARD_GAME_API", "https://opensource.aoe.com/the-card-game-data")

	return &Config{
		Port:        v.GetString("BACKEND_PORT"),
		CardGameAPI: v.GetString("CARD_GAME_API"),
	}, nil
}

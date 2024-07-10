package config

import (
	"github.com/spf13/viper"
)

type Config struct {
	Port          string
	PlayersAPIURL string
}

func Load() (*Config, error) {
	v := viper.New()

	v.SetConfigFile(".env")
	v.SetConfigType("env")

	err := v.ReadInConfig()
	if err != nil {
		return nil, err
	}

	v.SetDefault("PORT", "8080")
	v.SetDefault("PLAYERS_API_URL", "https://opensource.aoe.com/the-card-game-data/player.json")

	v.AutomaticEnv()

	return &Config{
		Port:          v.GetString("PORT"),
		PlayersAPIURL: v.GetString("PLAYERS_API_URL"),
	}, nil
}

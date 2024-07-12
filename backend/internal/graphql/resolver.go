package graphql

import "github.com/kuosandys/omnevo-card-game/backend/player"

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	PlayerService player.PlayerService
}

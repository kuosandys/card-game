package player

import (
	"github.com/kuosandys/omnevo-card-game/backend/internal/graphql/model"
)

func ToGraphQLPlayer(player *Player) *model.Player {
	return &model.Player{
		ID:         player.ID,
		RealName:   player.RealName,
		PlayerName: player.PlayerName,
		Asset:      player.Asset,
	}
}

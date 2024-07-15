package player

import (
	"strconv"

	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
)

func ToDomainPlayer(apiPlayer *api.ApiPlayer, id int) *Player {
	return &Player{
		ID:         strconv.Itoa(id),
		RealName:   apiPlayer.RealName,
		PlayerName: apiPlayer.PlayerName,
		Asset:      apiPlayer.Asset,
	}
}

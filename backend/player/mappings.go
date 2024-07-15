package player

import (
	"strconv"

	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
	"github.com/kuosandys/omnevo-card-game/backend/internal/graphql/model"
)

func FromApiPlayer(apiPlayer *api.ApiPlayer, id int) *Player {
	return &Player{
		ID:         strconv.Itoa(id),
		RealName:   apiPlayer.RealName,
		PlayerName: apiPlayer.PlayerName,
		Asset:      apiPlayer.Asset,
	}
}

func ToApiPlayer(player *Player) *api.ApiPlayer {
	return &api.ApiPlayer{
		RealName:   player.RealName,
		PlayerName: player.PlayerName,
		Asset:      player.Asset,
	}
}

func ToGraphQLPlayer(player *Player) *model.Player {
	return &model.Player{
		ID:         player.ID,
		RealName:   player.RealName,
		PlayerName: player.PlayerName,
		Asset:      player.Asset,
	}
}

func FromGraphQLPlayer(player model.PlayerInput) *Player {
	return &Player{
		ID:         player.ID,
		RealName:   player.RealName,
		PlayerName: player.PlayerName,
		Asset:      player.Asset,
	}
}

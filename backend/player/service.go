package player

import (
	"context"
	"fmt"
	"sort"
)

// PlayerService defines an interface for interacting with the Player domain.
type PlayerService interface {
	GetPlayers(ctx context.Context, sortBy *string, sortOrder *SortOrder) ([]*Player, error)
	SubmitPlayer(ctx context.Context, player *Player) (*Player, error)
}

type playerService struct {
	repo PlayerRepository
}

var _ PlayerService = (*playerService)(nil)

// NewPlayerService creates a new player service with a given repo (e.g. an external API client).
func NewPlayerService(repo PlayerRepository) *playerService {
	return &playerService{
		repo: repo,
	}
}

// GetPlayers gets all players.
func (p *playerService) GetPlayers(ctx context.Context, sortBy *string, sortOrder *SortOrder) ([]*Player, error) {
	apiPlayers, err := p.repo.FetchPlayers(ctx)
	if err != nil {
		return nil, fmt.Errorf("unable to fetch players: %w", err)
	}

	var players = make([]*Player, len(apiPlayers))
	for i, apiPlayer := range apiPlayers {
		players[i] = FromApiPlayer(apiPlayer, i+1)
	}

	if sortBy != nil {
		order := SortOrderAsc
		if sortOrder != nil {
			order = *sortOrder
		}
		players = sortPlayers(players, *sortBy, order)
	}

	return players, nil
}

// sortPlayers sorts a list of players by a given sort by field and sort order.
func sortPlayers(players []*Player, sortBy string, sortOrder SortOrder) []*Player {
	sort.Slice(players, func(a, b int) bool {
		var comparison bool
		switch sortBy {
		case "realName":
			comparison = players[a].RealName < players[b].RealName
		case "playerName":
			comparison = players[a].PlayerName < players[b].PlayerName
		case "asset":
			comparison = players[a].Asset < players[b].Asset
		}

		if sortOrder == SortOrderDesc {
			return !comparison
		}
		return comparison
	})

	return players
}

// SubmitPlayer submits a player.
func (p *playerService) SubmitPlayer(ctx context.Context, player *Player) (*Player, error) {
	// TODO: implement player submission.
	fmt.Printf("Received player submission: %+v\n", *ToApiPlayer(player))
	return player, nil
}

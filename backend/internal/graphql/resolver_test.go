package graphql

import (
	"context"
	"errors"
	"reflect"
	"testing"

	"github.com/kuosandys/omnevo-card-game/backend/internal/graphql/model"
	"github.com/kuosandys/omnevo-card-game/backend/player"
)

type MockPlayerService struct {
	players []*player.Player
	err     error
}

func (m *MockPlayerService) GetPlayers(ctx context.Context, sortBy *string, sortOrder *player.SortOrder) ([]*player.Player, error) {
	return m.players, m.err
}

func TestPlayerResolvers(t *testing.T) {
	testCases := []struct {
		name            string
		mockPlayers     []*player.Player
		mockError       error
		expectedPlayers []*model.Player
		expectError     bool
	}{
		{
			name: "it gets a list of players",
			mockPlayers: []*player.Player{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "meow", ID: "1"},
				{RealName: "Test Name", PlayerName: "testplayer", Asset: "Test assets", ID: "2"},
			},
			mockError: nil,
			expectedPlayers: []*model.Player{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "meow", ID: "1"},
				{RealName: "Test Name", PlayerName: "testplayer", Asset: "Test assets", ID: "2"},
			},
			expectError: false,
		},
		{
			name:            "it handles server errors",
			mockPlayers:     nil,
			mockError:       errors.New("server error"),
			expectedPlayers: nil,
			expectError:     true,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			MockPlayerService := &MockPlayerService{
				players: tc.mockPlayers,
				err:     tc.mockError,
			}
			resolver := &Resolver{PlayerService: MockPlayerService}
			query := &queryResolver{resolver}
			players, err := query.Players(context.Background(), nil)

			if tc.expectError && err == nil {
				t.Errorf("Expected error but got no error")
			}

			if !tc.expectError && err != nil {
				t.Errorf("Expected no errors but got %v", err)
			}

			for i := range players {
				if !reflect.DeepEqual(players[i], tc.expectedPlayers[i]) {
					t.Errorf("Expected %#v but got %#v", tc.expectedPlayers[i], players[i])
				}
			}
		})
	}
}

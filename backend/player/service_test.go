package player

import (
	"context"
	"errors"
	"reflect"
	"testing"
)

type MockPlayerRepository struct {
	players []*Player
	err     error
}

func (m *MockPlayerRepository) FetchPlayers(ctx context.Context) ([]*Player, error) {
	return m.players, m.err
}

func TestPlayerService_GetPlayers(t *testing.T) {
	testCases := []struct {
		name            string
		mockPlayers     []*Player
		mockError       error
		expectedPlayers []*Player
		expectedError   error
	}{
		{
			name: "it gets list of players",
			mockPlayers: []*Player{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "meow"},
				{RealName: "Test Name", PlayerName: "testplayer", Asset: "Test asset"},
			},
			mockError: nil,
			expectedPlayers: []*Player{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "meow"},
				{RealName: "Test Name", PlayerName: "testplayer", Asset: "Test asset"},
			},
			expectedError: nil,
		},
		{
			name:            "it handles an empty list of players",
			mockPlayers:     []*Player{},
			mockError:       nil,
			expectedPlayers: []*Player{},
			expectedError:   nil,
		},
		{
			name:            "it handles repository errors",
			mockPlayers:     nil,
			mockError:       errors.New("repository error"),
			expectedPlayers: nil,
			expectedError:   errors.New("repository error"),
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			playerService := NewPlayerService(&MockPlayerRepository{
				players: tc.mockPlayers,
				err:     tc.mockError,
			})
			players, err := playerService.GetPlayers(context.Background())

			if tc.expectedError != nil && err == nil {
				t.Errorf("Expected error %v but got none", tc.expectedError)
			}

			if tc.expectedError == nil && err != nil {
				t.Errorf("Expected no errors but got error: %v", err)
			}

			for i := range players {
				if !reflect.DeepEqual(players[i], tc.expectedPlayers[i]) {
					t.Errorf("Expected players %+v but got %+v", tc.expectedPlayers[i], players[i])
				}
			}
		})
	}
}

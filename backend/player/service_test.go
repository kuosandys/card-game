package player

import (
	"bytes"
	"context"
	"errors"
	"os"
	"reflect"
	"strings"
	"testing"

	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
	"github.com/kuosandys/omnevo-card-game/backend/logger"
)

func TestPlayerService_GetPlayers(t *testing.T) {
	realName := "realName"
	playerName := "playerName"
	sortOrderAsc := SortOrderAsc
	sortOrderDesc := SortOrderDesc

	testCases := []struct {
		name            string
		mockPlayers     []*api.ApiPlayer
		mockError       error
		sortBy          *string
		sortOrder       *SortOrder
		expectedPlayers []*Player
		expectedError   error
	}{
		{
			name: "gets list of players",
			mockPlayers: []*api.ApiPlayer{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark"},
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
			},
			mockError: nil,
			sortBy:    nil,
			sortOrder: nil,
			expectedPlayers: []*Player{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay", ID: "1"},
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark", ID: "2"},
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy", ID: "3"},
			},
			expectedError: nil,
		},
		{
			name:            "handles an empty list of players",
			mockPlayers:     []*api.ApiPlayer{},
			mockError:       nil,
			sortBy:          nil,
			sortOrder:       nil,
			expectedPlayers: []*Player{},
			expectedError:   nil,
		},
		{
			name:            "handles repository errors",
			mockPlayers:     nil,
			mockError:       errors.New("repository error"),
			sortBy:          nil,
			sortOrder:       nil,
			expectedPlayers: nil,
			expectedError:   errors.New("repository error"),
		},
		{
			name: "sorts players by realName in ascending order",
			mockPlayers: []*api.ApiPlayer{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark"},
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
			},
			mockError: nil,
			sortBy:    &realName,
			sortOrder: &sortOrderAsc,
			expectedPlayers: []*Player{
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark", ID: "2"},
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay", ID: "1"},
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy", ID: "3"},
			},
			expectedError: nil,
		},
		{
			name: "sorts players by playerName in descending order",
			mockPlayers: []*api.ApiPlayer{
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark"},
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
			},
			mockError: nil,
			sortBy:    &playerName,
			sortOrder: &sortOrderDesc,
			expectedPlayers: []*Player{
				{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy", ID: "3"},
				{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay", ID: "1"},
				{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "bark", ID: "2"},
			},
			expectedError: nil,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			playerService := NewPlayerService(&MockPlayerRepository{
				players: tc.mockPlayers,
				err:     tc.mockError,
			}, logger.NewLogger(os.Stdout))
			players, err := playerService.GetPlayers(context.Background(), tc.sortBy, tc.sortOrder)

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

func TestPlayerService_SubmitPlayer(t *testing.T) {
	t.Run("successfully submits a player", func(t *testing.T) {
		mockRepo := &MockPlayerRepository{}
		var buf bytes.Buffer
		mockLogger := logger.NewLogger(&buf)
		playerService := NewPlayerService(mockRepo, mockLogger)

		_, err := playerService.SubmitPlayer(context.Background(), &Player{
			RealName:   "New",
			PlayerName: "new123",
			Asset:      "new",
		})
		if err != nil {
			t.Errorf("Unexpected error: %v", err)
		}

		got := buf.String()
		want := "Received player submission: {New new123 new}\n"

		if !strings.Contains(got, want) {
			t.Errorf("Expected log to contain %q but got %q", want, got)
		}
	})
}

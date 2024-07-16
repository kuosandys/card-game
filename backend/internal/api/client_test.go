package api

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/kuosandys/omnevo-card-game/backend/logger"
)

func TestCardGameClient_FetchPlayers(t *testing.T) {
	testCases := []struct {
		name               string
		response           string
		responseStatusCode int
		expectError        bool
		expectedLength     int
	}{{
		name:           "fetches players data",
		response:       `[{"realName": "Baymax", "playerName": "baymax123", "asset": "meow"}]`,
		expectError:    false,
		expectedLength: 1,
	},
		{
			name:           "handles invalid data",
			response:       `[{"realName": "Baymax", "playerName":}]`,
			expectError:    true,
			expectedLength: 0,
		},
		{
			name:           "handles empty data",
			response:       `[]`,
			expectError:    false,
			expectedLength: 0,
		},
		{
			name:               "handles client request errors",
			response:           "",
			responseStatusCode: http.StatusInternalServerError,
			expectError:        true,
			expectedLength:     0,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if tc.responseStatusCode != 0 {
					w.WriteHeader(tc.responseStatusCode)
				}
				w.Write([]byte(tc.response))
			}))
			defer server.Close()

			client := NewCardGameClient(server.URL, 10*time.Second, logger.NewLogger(io.Discard))
			players, err := client.FetchPlayers(context.Background())

			if tc.expectError && err == nil {
				t.Errorf("Expected error but got none")
			}

			if !tc.expectError && err != nil {
				t.Errorf("Expected no errors but got error: %v", err)
			}

			if len(players) != tc.expectedLength {
				t.Errorf("Expected %d players in response but got %d", tc.expectedLength, len(players))
			}
		})
	}
}

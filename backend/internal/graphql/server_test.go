package graphql

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/kuosandys/omnevo-card-game/backend/player"
)

func TestGraphQLServer(t *testing.T) {
	mockPlayerService := &MockPlayerService{
		players: []*player.Player{
			{RealName: "Baymax", PlayerName: "baymax123", Asset: "meow"},
			{RealName: "Test Name", PlayerName: "testplayer", Asset: "Test assets"},
		},
		err: nil,
	}

	server := NewGraphQLServer(mockPlayerService, []string{"*"})

	tests := []struct {
		name           string
		query          string
		expectedStatus int
		expectedLength int
	}{
		{
			name: "query players",
			query: `
				query {
					players {
						realName
						playerName
						asset
					}
				}
			`,
			expectedStatus: http.StatusOK,
			expectedLength: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			body, _ := json.Marshal(map[string]string{"query": tt.query})
			req := httptest.NewRequest("POST", "/query", bytes.NewBuffer(body))
			req.Header.Set("Content-Type", "application/json")

			rr := httptest.NewRecorder()
			server.Handler().ServeHTTP(rr, req)

			if rr.Code != tt.expectedStatus {
				t.Errorf("Expected status %d, got %d", tt.expectedStatus, rr.Code)
			}

			var response struct {
				Data struct {
					Players []struct {
						RealName   string `json:"realName"`
						PlayerName string `json:"playerName"`
						Asset      string `json:"asset"`
					} `json:"players"`
				} `json:"data"`
			}

			json.Unmarshal(rr.Body.Bytes(), &response)

			if len(response.Data.Players) != tt.expectedLength {
				t.Errorf("Expected %d players but got %d", tt.expectedLength, len(response.Data.Players))
			}
		})
	}
}

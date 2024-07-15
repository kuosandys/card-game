package player

const (
	SortOrderAsc  SortOrder = "ASC"
	SortOrderDesc SortOrder = "DESC"
)

type Player struct {
	ID         string
	RealName   string
	PlayerName string
	Asset      string
}

type SortOrder string

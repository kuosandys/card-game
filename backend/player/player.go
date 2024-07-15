package player

type Player struct {
	ID         string
	RealName   string
	PlayerName string
	Asset      string
}

type SortOrder string

const (
	SortOrderAsc  SortOrder = "ASC"
	SortOrderDesc SortOrder = "DESC"
)

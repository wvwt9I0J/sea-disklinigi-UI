package data

import (
	_ "embed"
	"encoding/json"
	"log"
)

//go:embed clinic_overview.json
var canonicalOverviewJSON []byte

func GetCanonicalOverview() ClinicOverview {
	var ov ClinicOverview
	if err := json.Unmarshal(canonicalOverviewJSON, &ov); err != nil {
		log.Fatalf("invalid embedded clinic_overview.json: %v", err)
	}
	return ov
}

func GetCanonicalOverviewBytes() []byte {
	return canonicalOverviewJSON
}
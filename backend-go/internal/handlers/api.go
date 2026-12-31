package handlers

import (
	"encoding/json"
	"net/http"
	"runtime"
	"strconv"
	"time"

	"sea-dental-backend/internal/data"
	"sea-dental-backend/internal/middleware"
	"sea-dental-backend/internal/store"
)

type API struct {
	overview      data.ClinicOverview
	overviewBytes []byte
	store         *store.AppointmentStore
	startedAt     time.Time
}

func NewAPI(st *store.AppointmentStore) (*API, error) {
	ov := data.GetCanonicalOverview()
	raw, err := json.Marshal(ov)
	if err != nil {
		return nil, err
	}
	return &API{
		overview:      ov,
		overviewBytes: raw,
		store:         st,
		startedAt:     time.Now().UTC(),
	}, nil
}

func (a *API) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/health", a.HandleHealth)
	mux.HandleFunc("GET /api/v1/clinic/overview", a.HandleOverview)
	mux.HandleFunc("GET /api/v1/treatments", a.HandleTreatments)
	mux.HandleFunc("GET /api/v1/portfolio", a.HandlePortfolio)
	mux.HandleFunc("GET /api/v1/appointments/slots", a.HandleSlots)
	mux.HandleFunc("GET /api/v1/appointments", a.HandleListAppointments)
	mux.HandleFunc("POST /api/v1/appointments", a.HandleCreateAppointment)
}

func (a *API) HandleHealth(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	resp := map[string]any{
		"status":       "ok",
		"service":      "sea-dental-go-engine",
		"goVersion":    runtime.Version(),
		"goroutines":   runtime.NumGoroutine(),
		"uptimeSec":    int(time.Since(a.startedAt).Seconds()),
		"bookings":     a.store.Count(),
		"timestampUtc": time.Now().UTC().Format(time.RFC3339),
	}
	raw, _ := json.Marshal(resp)
	middleware.WriteJSONWithETag(w, r, raw, "no-store", start)
}

func (a *API) HandleOverview(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	middleware.WriteJSONWithETag(w, r, a.overviewBytes, "public, max-age=60, stale-while-revalidate=300", start)
}

func (a *API) HandleTreatments(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	raw, _ := json.Marshal(a.overview.Treatments)
	middleware.WriteJSONWithETag(w, r, raw, "public, max-age=120", start)
}

func (a *API) HandlePortfolio(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	cat := r.URL.Query().Get("category")
	items := a.overview.Portfolio
	if cat != "" && cat != "Tümü" {
		filtered := make([]data.PortfolioItem, 0, len(items))
		for _, item := range items {
			if item.Category == cat {
				filtered = append(filtered, item)
			}
		}
		items = filtered
	}
	raw, _ := json.Marshal(items)
	middleware.WriteJSONWithETag(w, r, raw, "public, max-age=120", start)
}

func (a *API) HandleSlots(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	date := r.URL.Query().Get("date")
	if date == "" {
		date = time.Now().AddDate(0, 0, 1).Format("2006-01-02")
	}
	slots := a.store.GetSlots(date)
	raw, _ := json.Marshal(map[string]any{
		"date":  date,
		"slots": slots,
	})
	middleware.WriteJSONWithETag(w, r, raw, "no-store", start)
}

func (a *API) HandleListAppointments(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	raw, _ := json.Marshal(map[string]any{
		"count":        a.store.Count(),
		"appointments": a.store.ListRecent(10),
	})
	middleware.WriteJSONWithETag(w, r, raw, "no-store", start)
}

func (a *API) HandleCreateAppointment(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	r.Body = http.MaxBytesReader(w, r.Body, 16*1024)
	var req store.Appointment
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{"error": "Geçersiz istek formatı"})
		return
	}

	created, err := a.store.Create(req)
	if err != nil {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(http.StatusUnprocessableEntity)
		_ = json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
		return
	}

	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("X-Go-Runtime-Us", strconv.FormatInt(time.Since(start).Microseconds(), 10))
	w.WriteHeader(http.StatusCreated)
	_ = json.NewEncoder(w).Encode(map[string]any{
		"message":     "VIP ön değerlendirme randevunuz onaylandı",
		"appointment": created,
	})
}
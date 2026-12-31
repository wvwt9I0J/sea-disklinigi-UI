package store

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

type Appointment struct {
	Code          string    `json:"code"`
	FullName      string    `json:"fullName"`
	Phone         string    `json:"phone"`
	Email         string    `json:"email"`
	Treatment     string    `json:"treatment"`
	PreferredDate string    `json:"preferredDate"`
	PreferredSlot string    `json:"preferredSlot"`
	SuiteType     string    `json:"suiteType"`
	Notes         string    `json:"notes"`
	Status        string    `json:"status"`
	CreatedAt     time.Time `json:"createdAt"`
}

type SlotAvailability struct {
	Time      string `json:"time"`
	Available bool   `json:"available"`
	Suite     string `json:"suite"`
}

type AppointmentStore struct {
	mu           sync.RWMutex
	filePath     string
	appointments []Appointment
}

var defaultSlots = []string{"09:30", "11:00", "13:30", "15:00", "16:30", "18:00"}

func NewAppointmentStore(filePath string) (*AppointmentStore, error) {
	s := &AppointmentStore{
		filePath:     filePath,
		appointments: make([]Appointment, 0),
	}
	if err := os.MkdirAll(filepath.Dir(filePath), 0o755); err != nil {
		return nil, err
	}
	if raw, err := os.ReadFile(filePath); err == nil && len(raw) > 0 {
		_ = json.Unmarshal(raw, &s.appointments)
	}
	return s, nil
}

func (s *AppointmentStore) GetSlots(date string) []SlotAvailability {
	s.mu.RLock()
	defer s.mu.RUnlock()

	booked := make(map[string]bool)
	for _, a := range s.appointments {
		if a.PreferredDate == date {
			booked[a.PreferredSlot] = true
		}
	}

	out := make([]SlotAvailability, 0, len(defaultSlots))
	for i, slot := range defaultSlots {
		suite := "Boğaz VIP Süit"
		if i%2 == 1 {
			suite = "Koi Bahçe Süiti"
		}
		out = append(out, SlotAvailability{
			Time:      slot,
			Available: !booked[slot],
			Suite:     suite,
		})
	}
	return out
}

func (s *AppointmentStore) Create(req Appointment) (Appointment, error) {
	req.FullName = strings.TrimSpace(req.FullName)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Email = strings.TrimSpace(req.Email)
	req.Treatment = strings.TrimSpace(req.Treatment)
	req.PreferredDate = strings.TrimSpace(req.PreferredDate)
	req.PreferredSlot = strings.TrimSpace(req.PreferredSlot)

	if len(req.FullName) < 2 {
		return Appointment{}, errors.New("Ad soyad en az 2 karakter olmalıdır")
	}
	if len(req.Phone) < 7 {
		return Appointment{}, errors.New("Geçerli bir telefon numarası giriniz")
	}
	if req.Treatment == "" {
		req.Treatment = "Ücretsiz 3D Ön Değerlendirme"
	}
	if req.SuiteType == "" {
		req.SuiteType = "Panoramik Boğaz VIP Süiti"
	}
	if req.PreferredDate == "" {
		req.PreferredDate = time.Now().AddDate(0, 0, 1).Format("2006-01-02")
	}
	if req.PreferredSlot == "" {
		req.PreferredSlot = "11:00"
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	for _, existing := range s.appointments {
		if existing.PreferredDate == req.PreferredDate && existing.PreferredSlot == req.PreferredSlot {
			return Appointment{}, errors.New("Seçilen tarih ve saat dolu. Lütfen uygun bir saat seçiniz")
		}
	}

	buf := make([]byte, 3)
	_, _ = rand.Read(buf)
	req.Code = "SEA-" + strings.ToUpper(hex.EncodeToString(buf))
	req.Status = "confirmed"
	req.CreatedAt = time.Now().UTC()

	s.appointments = append(s.appointments, req)
	_ = s.persistLocked()
	return req, nil
}

func (s *AppointmentStore) ListRecent(limit int) []Appointment {
	s.mu.RLock()
	defer s.mu.RUnlock()

	n := len(s.appointments)
	if n == 0 {
		return []Appointment{}
	}
	if limit > n {
		limit = n
	}
	res := make([]Appointment, 0, limit)
	for i := n - 1; i >= n-limit; i-- {
		res = append(res, s.appointments[i])
	}
	return res
}

func (s *AppointmentStore) Count() int {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return len(s.appointments)
}

func (s *AppointmentStore) persistLocked() error {
	raw, err := json.MarshalIndent(s.appointments, "", "  ")
	if err != nil {
		return err
	}
	tmp := s.filePath + ".tmp"
	if err := os.WriteFile(tmp, raw, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, s.filePath)
}
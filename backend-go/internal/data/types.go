package data

type ShowcaseMetric struct {
	ID          string `json:"id"`
	Value       string `json:"value"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Unit        string `json:"unit"`
}

type Treatment struct {
	ID         string   `json:"id"`
	Slug       string   `json:"slug"`
	Title      string   `json:"title"`
	Summary    string   `json:"summary"`
	Protocol   string   `json:"protocol"`
	Duration   string   `json:"duration"`
	Image      string   `json:"image"`
	Highlights []string `json:"highlights"`
}

type DepartmentUnit struct {
	ID           string   `json:"id"`
	Department   string   `json:"department"`
	LeadRole     string   `json:"leadRole"`
	SuiteName    string   `json:"suiteName"`
	Description  string   `json:"description"`
	Methodology  string   `json:"methodology"`
	Image        string   `json:"image"`
	Technologies []string `json:"technologies"`
}

type ScientificCitation struct {
	ID     int    `json:"id"`
	Author string `json:"author"`
	Topic  string `json:"topic"`
	Quote  string `json:"quote"`
	Source string `json:"source"`
	URL    string `json:"url"`
}

type PortfolioItem struct {
	ID          string `json:"id"`
	Category    string `json:"category"`
	Title       string `json:"title"`
	Location    string `json:"location"`
	Description string `json:"description"`
	Image       string `json:"image"`
	Aspect      string `json:"aspect"`
	Metric      string `json:"metric"`
}

type FAQItem struct {
	ID       string `json:"id"`
	Question string `json:"question"`
	Answer   string `json:"answer"`
}

type FounderProfile struct {
	Name       string   `json:"name"`
	Role       string   `json:"role"`
	Statement  string   `json:"statement"`
	Philosophy string   `json:"philosophy"`
	Portraits  []string `json:"portraits"`
	Cutouts    []string `json:"cutouts"`
}

type ClinicOverview struct {
	BrandName    string               `json:"brandName"`
	Tagline      string               `json:"tagline"`
	HeroTitle    string               `json:"heroTitle"`
	HeroSubtitle string               `json:"heroSubtitle"`
	Location     string               `json:"location"`
	Metrics      []ShowcaseMetric     `json:"metrics"`
	Treatments   []Treatment          `json:"treatments"`
	Departments  []DepartmentUnit     `json:"departments"`
	Citations    []ScientificCitation `json:"citations"`
	Portfolio    []PortfolioItem      `json:"portfolio"`
	FAQs         []FAQItem            `json:"faqs"`
	Founder      FounderProfile       `json:"founder"`
}
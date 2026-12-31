export interface ShowcaseMetric {
  id: string;
  value: string;
  title: string;
  description: string;
  unit: string;
}

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  summary: string;
  protocol: string;
  duration: string;
  image: string;
  highlights: string[];
}

export interface DepartmentUnit {
  id: string;
  department: string;
  leadRole: string;
  suiteName: string;
  description: string;
  methodology: string;
  image: string;
  technologies: string[];
}

export interface ScientificCitation {
  id: number;
  author: string;
  topic: string;
  quote: string;
  source: string;
  url: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  location: string;
  description: string;
  image: string;
  aspect: "wide" | "tall" | "square" | string;
  metric: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  statement: string;
  philosophy: string;
  portraits: string[];
  cutouts: string[];
}

export interface ClinicOverview {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  location: string;
  metrics: ShowcaseMetric[];
  treatments: Treatment[];
  departments: DepartmentUnit[];
  citations: ScientificCitation[];
  portfolio: PortfolioItem[];
  faqs: FAQItem[];
  founder: FounderProfile;
}

export interface SlotAvailability {
  time: string;
  available: boolean;
  suite: string;
}

export interface AppointmentPayload {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredSlot: string;
  suiteType: string;
  notes: string;
}

export interface AppointmentRecord extends AppointmentPayload {
  code: string;
  status: string;
  createdAt: string;
}
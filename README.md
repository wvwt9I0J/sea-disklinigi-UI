# Sea Dental Clinic — Hybrid Go + Next.js 16 + Blender 3D Web Platform

İstanbul Boğazı'nda 4.500 m² biyofilik diş sağlığı kampüsü **Sea Dental Clinic** için geliştirilmiş yüksek performanslı, 2.5D perspektif kolaj (Tulsa King hareketli fotomontaj / çerçeveden taşma tekniği) ve gerçek zamanlı Blender 5.3 → Three.js WebGL 3D deneyimi sunan web platformu.

## Mimari & Teknoloji Yığını

- **Backend Optimizasyon & API Motoru (`backend-go/`)**: Go 1.25 (`net/http`), Gzip sıkıştırma, SHA-256 ETag önbellekleme, mikrosaniye gecikme telemetrisi (`X-Go-Runtime-Us`) ve eşzamanlı güvenli JSON randevu / slot yönetimi (`http://127.0.0.1:8080`).
- **Frontend & BFF (`frontend-next/`)**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis Smooth Scroll, Three.js WebGL (`GLTFLoader` + `RoomEnvironment`), Lucide React (`http://127.0.0.1:3000`).
- **3D & Medya Hattı (`blender-assets/`, `scripts/`)**:
  - Blender 5.3.1 Python otomasyonuyla modellenen 4 parçalı anatomik 3D porselen molar, ultra ince lamina kabuğu, helisel cerrahi titanyum implant ve 75 µm CBCT halkaları (`frontend-next/public/models/dental-sculpture.glb`).
  - Python PIL/OpenCV/FFmpeg medya optimizasyon hattı: WebP görseller, şeffaf logo kesimleri (`#0033AF` & beyaz), Kurucu & CEO **Mustafa Deniz Güçlü** stüdyo alfa kesimleri ve `faststart` optimize klinik filmleri.

## Sayfalar

- `/` — Ana Sayfa (2.5D Perspektif Hero, 4 Perdeli Kaydırmalı Tulsa King Portalı + 3D Diş Eksploze Sahnesi, Tedavi İndeksi, Dental Sanat & İnteraktif 3D Stüdyosu, Kurucu Vizyonu, SSS & CTA)
- `/hakkimizda` — Biyofilik Mimari Felsefesi, Kurucu & CEO Mustafa Deniz Güçlü, Çift B Sınıfı Sterilizasyon, Okyanus Pedodonti ve 12 Kaynaklı Bilimsel Literatür
- `/doktorlarimiz` — Kurucu Liderlik, 4 Multidisipliner Klinik Birimi, İnteraktif 3D Anatomi İnceleyici ve Uzman Literatür Görüşleri
- `/portfoy` — İnteraktif Monokrom/Biyofilik Perspektif Kadraj Kıyaslayıcı, Filtrelenebilir Mimari & Sanat Galerisi, Lightbox, 3D Sergi ve Klinik Filmleri
- `/iletisim` — Go 1.25 Backend bağlantılı 60 Saniyede VIP Randevu & Canlı Müsaitlik Concierge Formu

## Çalıştırma

Tek komutla Go Backend (`:8080`) + Next.js Frontend (`:3000`) başlatmak için:

```powershell
.\scripts\dev.ps1
```

Veya ayrı terminallerde:

```powershell
# 1. Go 1.25 Backend
cd backend-go
go run ./cmd/server

# 2. Next.js 16 Frontend
cd frontend-next
npm run dev
```
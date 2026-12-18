# UI/UX Design Guide: Fintech SaaS Landing Page ("Gabrun")

Dokumen ini berisi spesifikasi sistem desain (*Design System*), tata letak, tipografi, palet warna, dan struktur komponen untuk membangun antarmuka *landing page* platform pembayaran digital **Gabrun**.

---

## 1. Visual Identity & Color System
Desain mengusung gaya **Modern Fintech SaaS** yang bersih, terpercaya, dan minimalis dengan dominasi latar terang serta aksen biru elektrik bergradasi.

### Primary Colors (Brand & Accents)
* **Vivid Electric Blue:** `#1D72F3` — Digunakan untuk tombol utama, ikon aktif, dan teks *highlight* pada judul.
* **Sky Light Blue:** `#68B2FF` — Digunakan sebagai titik awal gradasi *hero* dan aksen lembut.
* **Hero & CTA Gradient:** 
  ```css
  background: linear-gradient(135deg, #74B9FF 0%, #1B6EF3 50%, #0D47A1 100%);
  ```
  *(Dilengkapi efek kilau cahaya diagonal lembut / soft diagonal light rays).*

### Neutral Colors (Surfaces & Typography)
* **Pure White:** `#FFFFFF` — Latar belakang utama halaman & kartu UI.
* **Soft Cool Gray (Surface Alt):** `#F8FAFC` / `#F1F5F9` — Pemisah antar-*section* dan latar belakang kartu sekunder.
* **Outer Frame Canvas:** `#E2E8F0` — Margin luar halaman yang membingkai *container* utama.
* **Dark Slate (Primary Text):** `#0F172A` — Untuk *heading* utama pada latar putih.
* **Muted Slate (Secondary Text):** `#64748B` — Untuk deskripsi pendukung, *label*, dan *footer links*.

### Borders & Shadows
* **Subtle Border:** `1px solid #E2E8F0` atau `1px solid rgba(255, 255, 255, 0.4)` untuk kartu melayang di atas gradasi biru.
* **Soft Elevation Shadow:** `0 20px 40px -15px rgba(15, 23, 42, 0.08)` (bayangan lembut kontras rendah di bawah *mockup* kartu).

---

## 2. Typography System
Menggunakan jenis huruf *geometric/neo-grotesque sans-serif* yang tajam dan mudah dibaca (rekomendasi: **Plus Jakarta Sans** atau **Inter**).

| Elemen | Ukuran (Desktop) | Font Weight | Line Height | Warna / Gaya |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Headline** | `48px` – `56px` | Bold (`700`) | `1.15` | `#FFFFFF` (Centered, dengan ikon inline di tengah teks) |
| **Section Heading** | `32px` – `36px` | Bold (`700`) | `1.25` | `#0F172A`, kata kunci tertentu diberi warna `#1D72F3` |
| **Sub-heading / Eyebrow** | `12px` – `14px` | SemiBold (`600`) | `1.4` | `#1D72F3` (Dalam *pill badge* kecil di atas judul) |
| **Body Copy** | `14px` – `16px` | Regular (`400`) | `1.6` | `#64748B` (Maksimal lebar teks `540px` agar tetap rapi) |
| **UI Card Numbers** | `20px` – `24px` | Bold (`700`) | `1.2` | `#0F172A` (`font-variant-numeric: tabular-nums` untuk nominal uang) |

---

## 3. Layout & Grid Architecture
* **Container Structure:** *Single-column vertical scrolling layout* dengan lebar konten maksimal `1140px` di dalam bingkai membulat (`border-radius: 24px`).
* **Section Spacing:** Jarak vertikal antar-*section* konsisten sebesar `96px` – `120px` (*generous whitespace*).
* **Border Radius System:**
  * Outer Page / Hero Banner / CTA Banner: `20px` – `24px`
  * Floating Dashboard Cards: `16px`
  * Buttons & Input Fields: `9999px` (*Full pill shape*)

---

## 4. Section-by-Section Wireframe & Component Spec

### A. Hero Section (Top)
* **Layout:** Panel kotak dengan gradasi biru cerah (`border-radius: 20px`), memiliki *top navbar* minimalis (Logo bulat putih di kiri, tombol hitam kapsul *"Get Started"* di kanan).
* **Konten Tengah:**
  * *Eyebrow pill* transparan di atas judul.
  * Judul utama putih: *"Make Your Business Payment Fast and Secure, with [Icon] Gabrun"*.
  * *Inline Email Input + CTA Pill*: Kolom input transparan berkaca (*glassmorphism*) dengan tombol hitam solid di sisi kanan.
* **Visual Bawah Hero:** 3 kartu *dashboard* transaksi melayang sejajar horizontal (kartu tengah paling menonjol menampilkan saldo `$3,050.00`, diapit kartu profil pengguna di kiri dan kanan).

### B. Social Proof / Trust Bar
* **Layout:** Latar putih bersih, terpusat (*centered*).
* **Konten:** Judul kecil *"Trusted By More Than **+10,000** Users"* diikuti deretan logo mitra monokrom/abu-abu halus dalam satu baris (*PayPal, Notion, Slack, Loom, Monday, Afterpay*).

### C. Feature 1: Target Audience Cards
* **Heading:** *"Get The Most Powerful and **Easy to Use** Payment Software"*
* **Komponen:** Tab filter kecil di bawah judul (*Start-ups, Freelancers, Agencies*), diikuti 3 kartu berdampingan. Kartu aktif di tengah menggunakan gradasi biru menyala dengan teks putih (*"Freelancers"*), sementara kartu kiri & kanan berwarna putih dengan border tipis (*"Start-ups"*).

### D. Feature 2: Rewards & Invoice Preview
* **Heading:** *"Rewards That are Endlessly **Rewarding** For Every Transaction"*
* **Komponen:** Satu kartu *mockup* antarmuka *invoice* di tengah (*"Invoice from PayPal — $584.00"*) lengkap dengan detail penerima, nominal, dan tombol aksi biru lebar (*"Pay $584.00"*) di bagian bawah kartu.

### E. Feature 3: Security & Network Flow
* **Heading:** *"Keep Your Money Secure **Always**"*
* **Komponen:** Diagram alur transaksi terpusat. Kartu saldo utama di tengah (`$3,050.00`) terhubung dengan garis tipis ke 4 *avatar* pengguna/penerima kecil di sisi kiri dan kanan yang dilengkapi lencana status hijau/biru.

### F. Feature 4: Speed & Split Layout
* **Layout:** Grid 2 kolom asimetris (Kiri: Teks, Kanan: Visual UI).
* **Kolom Kiri:** Judul *"Collect All Payments Within **Minutes**"*, deskripsi singkat, dan daftar 4 *feature pills* horizontal di bagian bawah.
* **Kolom Kanan:** *Mockup* kartu pembayaran vertikal menampilkan saldo `$3,050.00` dan tombol konfirmasi di bagian bawah.

### G. Bottom Call-to-Action (CTA) & Footer
* **CTA Banner:** Mengulang gaya panel gradasi biru dari *Hero Section* dengan sudut membulat (`20px`), judul putih terpusat *"Start Accepting Payments in Just 4 Minutes"*, dan kolom input kapsul + tombol hitam.
* **Footer:** Latar putih bersih dengan 4 kolom ringan (Deskripsi singkat + Logo **Gabrun** di kiri, 2 kolom tautan navigasi di tengah, dan 4 ikon media sosial bulat gelap di kanan).

---

## 5. Micro-Interactions & UI Polish (Frontend Implementation)
* **Glassmorphism:** Gunakan `backdrop-filter: blur(12px)` dan `background: rgba(255, 255, 255, 0.15)` pada *input bar* di atas latar biru.
* **Hover States:** Kartu fitur memiliki transisi halus (`transition: all 0.25s ease`) dengan sedikit kenaikan posisi (`transform: translateY(-4px)`) saat diarahkan kursor.
* **No Real Photography:** Hindari penggunaan foto stok manusia berukuran besar; gunakan hanya ilustrasi vektor UI, *badge* ikon minimalis, dan *avatar* mikro (`24px`) pada diagram alur.
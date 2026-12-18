# EduA Indonesia — Frontend

Landing page **EduA Indonesia** (bimbingan belajar SD, SMP, SMA, mahasiswa, serta umum/pegawai)
dibangun dengan React + Vite.

Tampilan mengikuti referensi desain `Docs/img/blue-rev.png`: gaya light-blue SaaS dengan
hero biru langit, kartu glassmorphism, heading centered, dan CTA berbentuk pil gelap.
Seluruh isi — teks, program, foto, dan kontak — diambil dari proyek
`edualandingpage` (`localhost:5175`), tanpa data dummy.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run build    # build produksi
npm run preview  # pratinjau hasil build
npm run lint     # oxlint
```

## Bagian halaman

- Hero biru langit dengan judul centered, chip brand, form konsultasi WhatsApp,
  dan kolase kartu glass berisi foto tutor asli
- Logo/jenjang strip (SD–UMUM, UTBK, TOEFL, CPNS, Excel)
- Program belajar dengan tab interaktif dan kartu aktif bergradien biru (carousel kartu)
- Tentang EduA dalam kartu ringkasan berisi statistik nyata
- Enam keunggulan layanan
- Visi & Misi
- Galeri dengan filter kategori dan lightbox
- Kontak + formulir yang terhubung ke WhatsApp
- Banner CTA dan footer

## Struktur folder

```
src/
├── components/
│   ├── layout/
│   │   ├── Header/
│   │   │   ├── SiteHeader.jsx        # wrapper header (state menu mobile)
│   │   │   ├── HeaderNav.jsx          # navigasi + CTA mobile
│   │   │   └── Header.css
│   │   └── Footer/
│   │       ├── SiteFooter.jsx         # wrapper footer
│   │       ├── FooterBrand.jsx        # logo, deskripsi, sosial
│   │       ├── FooterLinks.jsx        # kolom halaman & program
│   │       ├── FooterContact.jsx      # kolom kontak
│   │       └── Footer.css
│   ├── sections/
│   │   ├── Hero/
│   │   │   ├── HeroSection.jsx        # wrapper section hero
│   │   │   ├── HeroContent.jsx        # judul, eyebrow, deskripsi
│   │   │   ├── HeroConsultForm.jsx   # form konsultasi WhatsApp
│   │   │   ├── HeroShowcase.jsx       # kolase kartu hero
│   │   │   ├── HeroGlassCard.jsx      # kartu glass kiri/kanan
│   │   │   ├── HeroPhotoCard.jsx      # kartu foto tengah
│   │   │   └── Hero.css
│   │   ├── Logos/
│   │   │   ├── LogoSection.jsx        # strip jenjang/program
│   │   │   ├── LogoStrip.jsx          # daftar chip logo/jenjang
│   │   │   └── Logos.css
│   │   ├── Programs/
│   │   │   ├── ProgramSection.jsx     # wrapper program + state tab
│   │   │   ├── ProgramTabs.jsx        # tab pilihan program
│   │   │   ├── ProgramCard.jsx        # kartu program/carousel item
│   │   │   └── Programs.css
│   │   ├── About/
│   │   │   ├── AboutSection.jsx
│   │   │   ├── AboutCard.jsx
│   │   │   └── About.css
│   │   ├── Features/
│   │   │   ├── FeaturesSection.jsx
│   │   │   ├── FeatureCard.jsx
│   │   │   └── Features.css
│   │   ├── VisiMisi/
│   │   │   ├── VisiMisiSection.jsx
│   │   │   ├── VisiCard.jsx
│   │   │   ├── MisiCard.jsx
│   │   │   └── VisiMisi.css
│   │   ├── Gallery/
│   │   │   ├── GallerySection.jsx     # wrapper galeri + state filter/lightbox
│   │   │   ├── GalleryFilters.jsx     # tombol filter kategori
│   │   │   ├── GalleryGrid.jsx        # grid foto
│   │   │   ├── GalleryCard.jsx        # kartu foto
│   │   │   ├── GalleryLightbox.jsx    # modal preview foto
│   │   │   └── Gallery.css
│   │   ├── Contact/
│   │   │   ├── ContactSection.jsx     # wrapper kontak + submit WhatsApp
│   │   │   ├── ContactInfo.jsx        # heading, langkah, chips
│   │   │   ├── ContactDetails.jsx     # alamat/telepon/email/jam
│   │   │   ├── ContactForm.jsx        # form WhatsApp
│   │   │   ├── ContactQuickActions.jsx# tombol cepat WA/email
│   │   │   └── Contact.css
│   │   └── Cta/
│   │       ├── CtaSection.jsx
│   │       ├── CtaBanner.jsx
│   │       └── Cta.css
│   └── ui/
│       ├── ButtonLink.jsx/.css
│       ├── Icon.jsx
│       └── SectionHeading.jsx/.css
├── styles/
│   ├── tokens.css         # Warna, tipografi, radius, shadow
│   └── global.css         # Reset, page shell, utilitas grid
├── utils/
│   └── links.js           # Helper WhatsApp, telepon, dan email
├── App.jsx
└── main.jsx
```

## Sumber data

Semua konten dan teks ditulis langsung sebagai markup JSX di file komponennya
masing-masing (`src/components/sections/*.jsx` dan `src/components/layout/*.jsx`).
Tidak ada file konten terpusat dan tidak ada objek/array data di atas file — teks,
daftar kartu, tautan navigasi, dan kontak ditulis langsung di elemennya bersama class
Tailwind:

- Hero (`HeroSection.jsx`): judul, CTA, form konsultasi, kartu, dan statistik
- Program (`ProgramSection.jsx`): 3 program jenjang + tab
- Keunggulan (`FeaturesSection.jsx`): 6 kartu layanan
- Tentang (`AboutSection.jsx`), visi & misi (`VisiMisiSection.jsx`), galeri
  (`GallerySection.jsx`), kontak (`ContactSection.jsx`), dan CTA (`CtaSection.jsx`)
- Header (`SiteHeader.jsx`) dan footer (`SiteFooter.jsx`): navigasi, kontak, dan sosial
- Foto asli di `public/images/`

Statistik: 5.000+ siswa, 180+ tutor, 95% siswa naik nilai, 45+ area & cabang.

Formulir kontak dan konsultasi tidak memakai backend palsu: saat dikirim, keduanya
membuka WhatsApp dengan pesan yang sudah terisi. Nomor WhatsApp, email, alamat, dan
jam operasional diubah langsung pada file komponen yang menampilkannya.

## Tipografi & warna

Menggunakan **Plus Jakarta Sans** (400–800). Warna brand utama `#142d88`,
aksen biru `#2f6bff`, dan aksen merah `#e31e24`. Ubah lewat `src/styles/tokens.css`.

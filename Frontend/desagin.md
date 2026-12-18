# Aturan Desain — Streak Cards (Gaya Duolingo: Banyak Kartu & Animasi Halus)

Dokumen ini merangkum aturan visual, komposisi, interaksi, dan animasi untuk sistem desain **Streak Cards** bergaya aplikasi **Duolingo**. Gunakan sebagai pedoman saat membuat kartu pencapaian, streak, atau progres harian dengan karakter ilustratif yang ekspresif dan animasi halus.

## Prinsip Inti Gaya Duolingo & Animasi Halus

- **Berbasis Banyak Kartu (Multi-Card System)**: Setiap informasi status, progres, tantangan, dan pencapaian disajikan dalam kartu-kartu terpisah yang modular, ringkas, dan mudah dipindai sekaligus dalam satu grid.
- **Animasi Halus & Responsif**:
  - Gunakan transisi masuk bertahap (*staggered fade-in / slide-up*) dengan kurva `cubic-bezier(0.22, 1, 0.36, 1)` berdurasi `280ms–450ms`.
  - Terapkan micro-interaction lembut saat *hover* (`-translate-y-1`, skala halus `1.02`) dan *active/tap* (`scale-[0.98]`), serta transisi halus pada indikator progres mingguan dan pose maskot.
  - Hormati preferensi aksesibilitas `prefers-reduced-motion` agar animasi non-esensial dapat dinonaktifkan secara otomatis.

---

## 1. Arah Visual

- Gunakan gaya *playful*, *friendly*, dan *game-like*.
- Tampilan harus terasa ringan, ekspresif, dan mudah dipahami dalam sekali lihat.
- Kombinasikan UI sederhana dengan ilustrasi karakter 3D/*cartoon* yang ekspresif.
- Prioritaskan hierarki informasi: **jumlah hari**, **pesan singkat**, **progres mingguan**, lalu **ilustrasi**.
- Hindari ornamen yang tidak membantu konteks atau memperjelas emosi kartu.

## 2. Latar dan Tata Letak

- Gunakan latar halaman abu-abu sangat muda atau *off-white* (`#F1F0F4` sebagai titik awal).
- Susun kartu dalam grid yang seimbang dengan jarak antarkartu konsisten.
- Variasikan ukuran kartu sesuai prioritas konten:
  - **Kartu horizontal besar** untuk status streak utama.
  - **Kartu persegi atau hampir persegi** untuk status ringkas.
  - **Kartu horizontal lebar** untuk status gagal atau peringatan.
- Gunakan sudut membulat besar, sekitar `28–36 px` pada kanvas desktop `1024 px`.
- Sisakan ruang di tepi kartu agar teks dan ilustrasi tidak terasa sesak.
- Pastikan komposisi tetap terbaca ketika kartu ditampilkan pada ukuran lebih kecil.

## 3. Bentuk Kartu

- Setiap kartu menggunakan satu warna dominan yang kuat.
- Gunakan radius sudut konsisten di seluruh variasi kartu.
- Hindari garis tepi yang tebal; pemisahan kartu terutama berasal dari warna dan ruang kosong.
- Ilustrasi boleh menembus atau mendekati tepi kartu, tetapi tidak boleh menutupi informasi utama.
- Terapkan padding internal yang cukup, terutama pada area judul dan indikator progres.

## 4. Palet Warna

Gunakan warna jenuh dan kontras tinggi, dengan warna yang merepresentasikan kondisi:

| Kondisi | Warna Utama | Arah Penggunaan |
| --- | --- | --- |
| Streak aktif / positif | Oranye terang (`#FF7900`–`#FF8A00`) | Pencapaian dan momentum |
| Status singkat / netral | Biru (`#3F91CC`) | Kartu informasi ringkas |
| Tantangan / motivasi | Ungu (`#873BEA`) | Ajakan atau dorongan |
| Streak bermasalah / terputus | Merah bata gelap (`#70291F`) dengan aksen koral | Peringatan dan rasa kehilangan |

Aturan warna:
- Gunakan teks putih atau putih hangat pada latar berwarna gelap/pekat.
- Pastikan teks sekunder tetap memiliki kontras yang cukup.
- Gunakan warna aksen yang lebih terang untuk ikon, indikator, atau sorotan.
- Jangan mengandalkan warna saja untuk menyampaikan status; sertakan angka, ikon, atau teks.
- Nilai hex di atas adalah panduan awal dan boleh disesuaikan selama karakter visual tetap konsisten.

## 5. Tipografi dan Hierarki

- Gunakan *sans-serif* modern dengan bentuk ramah dan mudah dibaca.
- Angka streak menjadi elemen teks paling dominan.
- Format judul utama: **ikon kecil + angka + label `Days`**.
- Gunakan bobot *bold*/*semibold* untuk angka dan judul.
- Pesan pendukung menggunakan ukuran lebih kecil dan bobot *regular*.
- Label hari (`Mo`, `Tu`, `We`, `Th`, `Fr`) dibuat ringkas, rata, dan konsisten.
- Hindari terlalu banyak variasi ukuran, jenis huruf, atau gaya dekoratif.
- Jaga jarak yang jelas antara judul, pesan, dan indikator progres.

## 6. Ikon dan Indikator Streak

- Letakkan ikon api atau ikon status di dekat angka streak.
- Ikon harus sederhana, mudah dikenali, dan memiliki ukuran seimbang dengan teks judul.
- Untuk progres mingguan, tampilkan label hari di atas deretan lingkaran.
- Gunakan lingkaran berukuran seragam dan jarak yang konsisten.
- Hari yang selesai ditandai dengan lingkaran terang dan tanda centang.
- Hari yang belum selesai menggunakan lingkaran dengan warna lebih redup atau transparansi lebih rendah.
- Jika streak bermasalah, gunakan aksen peringatan kecil pada ikon status, bukan dekorasi yang berlebihan.

## 7. Ilustrasi Karakter

- Gunakan karakter kartun dengan siluet kuat dan ekspresi yang mudah dibaca.
- Karakter dapat berupa maskot dinosaurus atau makhluk fantasi yang konsisten dalam satu produk.
- Gunakan ekspresi sesuai keadaan:
  - **Bangga atau bersemangat** untuk streak aktif.
  - **Terkejut, sedih, atau panik** untuk streak terputus.
  - **Percaya diri atau sedang beraksi** untuk kartu motivasi.
  - **Ekspresi lucu dan sedikit dramatis** untuk kartu status singkat.
- Ilustrasi memiliki volume, *shading* lembut, *highlight*, dan bayangan yang membuatnya terasa seperti 3D.
- Pertahankan bentuk wajah, proporsi, gaya mata, *outline*, dan material karakter agar konsisten antarkartu.
- Jangan membuat detail karakter terlalu kecil hingga hilang pada ukuran kartu.
- Tempatkan karakter di sisi kanan atau area bawah kartu bila kartu juga memuat teks.
- Pastikan wajah dan gestur karakter tidak terpotong secara tidak sengaja.

## 8. Pencahayaan dan Rendering Ilustrasi

- Gunakan pencahayaan lembut dengan *highlight* yang jelas.
- Terapkan gradasi halus pada tubuh karakter untuk memberi volume.
- Bayangan harus lembut dan tidak terlalu hitam.
- Warna karakter boleh sedikit lebih terang atau lebih kontras daripada latar agar terpisah secara visual.
- Hindari tekstur realistis berlebihan; hasil akhir tetap harus terasa seperti ilustrasi game yang bersih.

## 9. Komposisi Konten

- Tempatkan informasi utama pada area yang tidak tertutup karakter.
- Pada kartu horizontal, teks berada di kiri dan ilustrasi di kanan.
- Pada kartu persegi, susun judul di bagian atas dan karakter di bagian bawah.
- Pesan pendukung cukup satu kalimat pendek.
- Batasi informasi per kartu agar fokus tetap pada status streak.
- Gunakan *alignment* yang konsisten untuk judul, pesan, label hari, dan indikator.

## 10. Konsistensi Komponen

Buat komponen yang dapat digunakan ulang:
- `StreakCard`: wadah utama kartu.
- `StreakHeading`: ikon, angka, dan label hari.
- `StreakMessage`: teks pendukung.
- `WeeklyProgress`: label hari dan lingkaran progres.
- `MascotIllustration`: ilustrasi karakter.
- `StatusBadge`: penanda kondisi tambahan.

Variasi kartu sebaiknya menggunakan sistem komponen yang sama. Ubah tema warna, pesan, angka, progres, dan pose karakter tanpa mengubah aturan dasar layout.

## 11. Responsivitas

- **Desktop**: gunakan grid dengan variasi kartu horizontal dan persegi.
- **Tablet**: kurangi jumlah kolom dan pertahankan jarak antarkartu.
- **Mobile**: susun kartu menjadi satu kolom atau carousel horizontal bila sesuai kebutuhan.
- Skala ukuran teks dan padding secara proporsional.
- Jangan mengecilkan ilustrasi sampai ekspresinya tidak terbaca.
- Pada layar kecil, pertahankan angka streak dan pesan utama sebagai prioritas.

## 12. Aksesibilitas dan Keterbacaan

- Pastikan rasio kontras teks terhadap latar memadai.
- Jangan menyampaikan status hanya melalui perbedaan warna.
- Berikan label teks atau aksesibilitas untuk ikon yang bermakna.
- Tanda centang harus cukup besar untuk dikenali.
- Hindari teks kecil dengan kontras rendah, terutama pada pesan sekunder.
- Uji desain pada ukuran layar dan tingkat kecerahan yang berbeda.

## 13. Do and Don't

### Do
- Gunakan warna solid yang kuat dan konsisten.
- Buat angka streak sebagai fokus utama.
- Gunakan maskot yang ekspresif dan konsisten.
- Berikan ruang kosong yang cukup.
- Gunakan indikator progres yang sederhana.
- Cocokkan ekspresi karakter dengan pesan dan status.
- Gunakan animasi transisi yang halus, ringan, dan tidak mengganggu keterbacaan.

### Don't
- Jangan menumpuk terlalu banyak teks dalam satu kartu.
- Jangan menempatkan ilustrasi di atas angka atau pesan utama.
- Jangan mencampur gaya ilustrasi yang berbeda.
- Jangan menggunakan terlalu banyak warna aksen sekaligus.
- Jangan membuat radius, padding, dan jarak antarkomponen berubah-ubah tanpa alasan.
- Jangan menggunakan efek *glow*, *shadow*, atau *gradient* secara berlebihan.

## 14. Checklist Sebelum Rilis

- [ ] Angka streak langsung terlihat sebagai fokus utama.
- [ ] Pesan pendukung singkat dan mudah dibaca.
- [ ] Warna kartu sesuai dengan kondisi yang disampaikan.
- [ ] Ilustrasi memiliki ekspresi yang sesuai.
- [ ] Ilustrasi tidak menutupi informasi penting.
- [ ] Indikator progres memiliki ukuran dan jarak konsisten.
- [ ] Kontras teks dan ikon memadai.
- [ ] Kartu tetap terbaca pada ukuran mobile.
- [ ] Animasi antar-kartu dan interaksi terasa halus serta menghormati `prefers-reduced-motion`.
- [ ] Semua kartu terasa berasal dari satu sistem desain.

**Prinsip utama:** buat kartu streak yang ekspresif dan menyenangkan seperti gaya multi-kartu Duolingo dengan animasi halus, tetapi tetap mengutamakan keterbacaan, hierarki informasi, dan konsistensi komponen.


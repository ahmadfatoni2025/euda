---
name: Bento Grid EduA
description: Panduan mendesain section bento grid yang profesional untuk landing page EduA Indonesia — aturan grid 12 kolom, hierarki tile, token warna/radius proyek, pola tile interaktif (tabel filter+sort, kalender, diagram), responsif, motion, dan aksesibilitas. Gunakan saat membuat atau merombak section bergaya bento, memilih span tile, atau menilai apakah layout bento terasa "kotak-kotak biasa".
---

# Bento Grid — EduA Indonesia

Skill ini merangkum cara membangun bento grid yang terasa dirancang, bukan sekadar
kumpulan kartu. Semua nilai (warna, radius, ukuran teks) mengikuti token yang sudah
ada di `src/styles/global.css` dan pola section yang sudah dipakai di proyek ini.

Contoh implementasi acuan: `src/components/sections/FeaturesSection.jsx`
(bento 3 tile: chip die, kalender mingguan, tabel filter+sort).

## 1. Prinsip

1. **Satu tile punya peran, bukan semua sama.** Minimal ada: 1 tile dominan
   (visual/diagram atau interaktif), 1–2 tile pendukung, dan 1 tile ringkas.
   Hindari grid 6 kartu identik — itu card grid, bukan bento.
2. **Hierarki lewat ukuran, bukan warna saja.** Tile besar memuat visual atau
   interaksi; tile kecil memuat satu pesan. Rasio lebar yang sehat: 7/5, 8/4, 5/4/3.
3. **Ritme baris.** Setiap baris harus punya tinggi yang disengaja: baris pertama
   sering lebih tinggi (fokus), baris berikutnya lebih pendek.
4. **Satu aksen per tile.** Warna brand (`blue`/`primary`) untuk elemen aktif;
   sisanya netral (`ink`, `ink-soft`, `ink-muted`, `border`, `surface`).
5. **Isi nyata, bukan lorem.** Konten literal di JSX; jangan bikin array data di
   level modul. Konstanta internal komponen (map ikon, engine, keyframes) boleh.

## 2. Grid & breakpoint

```jsx
<div className="grid grid-cols-12 gap-4 max-[960px]:grid-cols-1 max-[960px]:gap-3">
```

- Desktop: 12 kolom, `gap-4` (16px). Tile: `col-span-7` / `col-span-5` / `col-span-12`.
- ≤960px: satu kolom, semua tile `col-span-full` (bukan `col-span-1`, dan jangan
  biarkan `col-span-7` — akan membuat track implisit dan overflow).
- ≤720px: isi tile ikut menyederhana (kolom tabel jadi 1, chip bisa di-scroll).
- ≤620px: padding tile turun (`p-6` → `p-5`), teks judul pakai clamp.

Kontainer section tetap:
`mx-auto w-[min(1120px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_36px)]`.

Tinggi tile tidak dipatok; biarkan `flex flex-col` + `flex-1` pada area visual
supaya tile sebaris saling menyamakan tinggi.

## 3. Anatomi tile

```jsx
<article
  data-reveal
  className="relative flex flex-col overflow-hidden rounded-[26px] border border-border
             bg-white p-6 shadow-soft max-[960px]:col-span-full max-[620px]:p-5"
>
  <p className="inline-flex items-center gap-1.5 rounded-pill border border-blue-border
                bg-blue-soft px-2.5 py-1 text-[9.5px] font-extrabold uppercase
                tracking-[0.08em] text-blue">
    <Icon name="target" size={11} strokeWidth={2.6} />
    Label tile
  </p>
  <h3 className="mt-3 text-[clamp(18px,2vw,21px)] font-bold leading-[1.25]
                 tracking-[-0.03em] text-ink">
    Satu pesan utama
  </h3>
  <p className="mt-2 max-w-[360px] text-[12.5px] leading-[1.65] text-ink-muted">
    Kalimat pendukung, maksimal dua baris di desktop.
  </p>
  {/* area visual / interaktif, flex-1 */}
  {/* footer opsional: meta kiri + tautan kanan */}
</article>
```

- Radius tile **26px** (`rounded-[26px]`); elemen dalam 16–18px; chip/pill `rounded-pill`.
- Background: section `bg-surface`, tile `bg-white`. Tile "hero" boleh gradien halus
  (`bg-[linear-gradient(155deg,#ffffff_0%,#f6faff_50%,#e9f1ff_100%)]`).
- Shadow: `shadow-soft` untuk tile biasa, `shadow-[0_30px_64px_-50px_rgba(24,64,150,0.6)]`
  untuk tile dominan. Jangan pakai bayangan gelap/tebal.
- Badge tile selalu ikon + teks uppercase 9.5px, `tracking-[0.08em]`.

## 4. Pola tile yang sudah terbukti

### a. Tile diagram (chip die / koneksi)
- SVG inline `viewBox` tetap, `className="h-auto w-full"`, `aria-hidden="true"`.
- Jalur pakai `stroke="#d6e5ff"`, denyut pakai `pathLength="100"` +
  `strokeDasharray="9 91"` + `className="animate-bento-trace"` dengan
  `animationDelay` bertahap (0, 0.55s, 1.1s, …).
- Sembunyikan label SVG di mobile (`className="max-[620px]:hidden"` pada `<g>`),
  karena skalanya jatuh di bawah 8px.

### b. Tile interaktif tabel (filter + sort)
- Baris ditulis literal di JSX. Filter: `style={{ display: cocok ? undefined : 'none' }}`.
- Sort: `style={{ order: asc ? 1 : -1 }}` per baris (rank literal), wadah `flex flex-col`.
- Jangan pakai `hidden` Tailwind pada item grid — `display:grid` menimpanya.
- Header kolom disembunyikan di mobile (`max-[720px]:hidden`), baris jadi
  `max-[720px]:grid-cols-1`, badge jenjang `max-[720px]:pl-12` agar sejajar judul.
- Filter chips: `flex items-center gap-1 overflow-x-auto` + `[scrollbar-width:none]`,
  jangan `flex-wrap` di dalam pill.
- Sertakan hitungan hasil ("5 program") dan `aria-pressed` pada tiap chip.

### c. Tile kalender / jadwal
- Grid eksplisit: `grid-cols-[34px_repeat(5,minmax(0,1fr))]`
  + `grid-rows-[16px_repeat(4,minmax(30px,1fr))]`, item ditempatkan dengan
  `col-start-* row-start-*` (tanpa sel kosong).
- Chip jadwal **wajib** `min-w-0` + `truncate` + tinggi tetap (`h-[34px]`,
  `max-[720px]:h-[28px]`); tanpa `min-w-0` chip akan meluber ke kolom sebelah.
- Satu chip di-highlight (gradien `linear-gradient(150deg,#3f7bff,#1d4ed8)`) sebagai
  slot unggulan; sisanya putih ber-border.

### d. Tile ringkas / statistik
- Angka besar `text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-0.04em]`,
  label 10–11px uppercase. Maksimal 3 angka per tile.

## 5. Warna & tipografi

| Peran | Token |
| --- | --- |
| Judul | `text-ink` |
| Body | `text-ink-muted` |
| Meta/label | `text-ink-soft` atau `text-ink-muted` |
| Aksen | `text-blue`, `bg-blue-soft`, `border-blue-border` |
| Sukses/aktif | `text-green`, `bg-green/10` |
| Aksen per jenjang | CSS var lokal `--feature-color` + `color-mix(in srgb, ...)` |

Ukuran: judul tile `clamp(18px,2vw,21px)`; body 12.5px/1.65; meta 10.5–11.5px;
badge 9–9.5px uppercase. Jangan mencampur lebih dari 3 ukuran teks per tile.

## 6. Motion

- Entrance: `data-reveal` (sudah ditangani GSAP di `App.jsx`), jangan animasi sendiri.
- Animasi khusus: tambahkan `@keyframes` + `@utility animate-*` di
  `src/styles/global.css` (contoh: `bento-trace`, `bento-glow`), lalu pakai kelasnya.
- Hover: `hover:-translate-y-px` / perubahan warna, durasi 200–300ms.
- Selalu aman untuk `prefers-reduced-motion` (sudah global; jangan pakai animasi
  yang wajib untuk memahami konten).

## 7. Aksesibilitas

- Tabel: `role="table"` + `role="row"` / `role="columnheader"` / `role="cell"`,
  `aria-label` pada wadah.
- Tombol filter/sort: `aria-pressed` atau `aria-label` dinamis; jangan hanya ikon.
- Kontras teks minimal 4.5:1 (`ink-muted` di atas putih aman; teks 8.5px hanya
  untuk chip dekoratif, bukan informasi penting).
- Jangan menyembunyikan informasi penting hanya lewat warna.

## 8. Checklist sebelum selesai

1. Ada 1 tile dominan dan minimal 2 ukuran span berbeda.
2. Semua tile `col-span-full` di ≤960px, tidak ada overflow horizontal.
3. Tidak ada `flex-wrap` pada baris chip; chip punya `min-w-0` + `truncate`.
4. Interaksi diuji: filter mengubah jumlah baris, sort mengubah urutan, `aria-pressed` benar.
5. `npm run lint` bersih, `npm run build` sukses.
6. Cek token Tailwind: semua kelas baru benar-benar ada di CSS hasil build.
7. Screenshot desktop 1440, tablet 900, mobile 390 — tidak ada teks terpotong.

## 9. Anti-pola

- 6 kartu identik dengan ikon + judul + paragraf (bukan bento).
- Semua tile `col-span-4` sehingga terlihat seperti grid biasa.
- Menaruh tabel panjang tanpa filter di dalam tile sempit.
- `hidden` Tailwind untuk menyembunyikan baris tabel/grid item.
- Animasi marquee/parallax di dalam tile kecil yang memicu reflow.
- Menyalin konten kontak/brand ke banyak file baru — pakai `waLink()` di
  `src/utils/links.js` dan konten literal yang sudah ada.

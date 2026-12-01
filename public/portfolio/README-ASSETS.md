# Panduan Auto-Replace Foto & Logo (`public/portfolio/`)

Folder ini terhubung langsung ke `src/data/portfolioData.ts`.
Untuk mengganti *placeholder* buatan dengan foto asli atau logo resmi:

1. **Cara Tercepat:** Simpan foto/logo Anda di sub-folder yang sesuai dengan nama file yang sama (jika ekstensi berubah dari `.svg` ke `.png` / `.jpg` / `.webp`, Anda cukup memberi tahu AI agent: *"jalankan skill asset-auto-replace"* atau ubah ekstensi di `src/data/portfolioData.ts`).
2. **Ukuran Dokumentasi Bebas / Bervariasi:** Anda bebas memasukkan foto *landscape*, *portrait*, maupun *square*. Sistem menggunakan properti `aspectHint` (`'landscape' | 'portrait' | 'square' | 'contain'`) agar foto tidak pernah penyet/*stretched*.

## Daftar Slot File Saat Ini

- **`portraits/` (Gunakan PNG/WebP Transparan Tanpa Background):**
  - `hero-cutout.*` -> Cover Utama (Bagian 1)
  - `about-cutout.*` -> Halaman About Me (Bagian 2.1)
  - `skills-cutout.*` -> Halaman Skills (Bagian 2.3)
  - `projects-cutout.*` -> Halaman Pembuka Project (Bagian 4.0)
  - `closing-cutout.*` -> Halaman Penutup Thank You (Bagian 6.2)
- **`education/`:** Dokumentasi kampus/wisuda/publikasi UNS (`uns-campus-landscape.*`, `uns-publication-portrait.*`, `uns-lab-square.*`)
- **`experience/`:** Dokumentasi magang Dexza Purnama & Kamar Pelajar
- **`projects/{market-dashboard,dollar-katalog,klinik,skinpal}/`:**
  - `thumbnail-main.*` -> Gambar kotak utama yang bisa diklik menuju halaman/website project
  - `doc-detail-1.*`, `doc-detail-2.*` -> Screenshot pendukung / arsitektur
- **`achievements/`:** Dokumentasi IDCamp Top 75 & Bangkit Academy
- **`certifications/`:** Scan/gambar sertifikat Google Cloud ACE, IDCamp/Dicoding, Bangkit, & kolase 25+ sertifikat
- **`logos/companies/`:** Logo UNS, Dexza Purnama, Kamar Pelajar, IDCamp, Bangkit, Dicoding
- **`logos/tech/`:** **Sudah terisi otomatis** dengan 24 ikon SVG *tech stack* resmi!

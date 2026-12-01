# Product Requirements Document (PRD)
## Creative Portfolio — Haidar Dzaky Musyaffa (PPT Slide-Deck & React Web App)

- **Owner:** Haidar Dzaky Musyaffa (`haidardzaky333@gmail.com`)
- **Active Branch:** `feat/creative-portfolio` *(branch `main` tetap menampilkan Coming Soon di Vercel sampai portofolio siap rilis)*
- **Target Output:**
  1. **Phase 1 — Presentation / PPT Deck (16:9 Editorial Slides):** Siap dipresentasikan atau diekspor menjadi `.pptx` / `.pdf` resolusi `1920x1080` dengan gaya visual poster kreatif (terinspirasi referensi deck editorial, namun disesuaikan dengan karakter maskulin, tegas, dan teknis).
  2. **Phase 2 — Interactive React.js Web Portfolio:** Aplikasi web interaktif berbasis **React 19 + Vite + Tailwind CSS + React Router + GSAP** dengan navigasi antar-bagian, animasi transisi terukur (*design engineering*), dan *interactive thumbnail cards* yang mengarah ke halaman detail / website inti tiap project.

---

## 1. Problem Statement & Tujuan Utama

CV teks standar mudah terlewat saat proses seleksi magang/kerja karena kurang menunjukkan bukti visual (*proof of work*), arsitektur sistem, dan dokumentasi nyata. Portofolio kreatif ini dirancang untuk:
1. Menyajikan profil **Junior IT Intern / Software Developer / Cloud & DevOps** secara **visual, tegas, dan mudah di-scan dalam < 5 detik per halaman** melalui penebalan kata kunci strategis (**bold emphasis**).
2. Menjembatani kebutuhan **presentasi PPT** dan **website interaktif** lewat pendekatan **Single Source of Truth (`src/data/portfolioData.ts`)** serta sistem *folder auto-replace* untuk foto dokumentasi, foto tanpa background (*cutout*), logo perusahaan, dan logo *tech stack*.
3. Menampilkan keempat proyek unggulan (**Market Intelligence Dashboard**, **Dollar Katalog**, **Klinik**, **Skinpal**) masing-masing dalam 1 halaman penuh dengan *thumbnail kotak interaktif* yang dapat di-klik menuju route detail (`/projects/:slug`) maupun URL aplikasi inti.

---

## 2. Batasan Konten (Content Scope & Exclusions)

- **Sumber Data Utama:** CV resmi **Haidar Dzaky Musyaffa**.
- **Eksklusi Eksplisit:** Pendidikan SMA (*SMA IT Darul Qur'an Mulia Boarding School*) beserta pencapaian SMA **TIDAK dimasukkan**. Fokus 100% pada pendidikan tinggi terakhir (**Universitas Sebelas Maret — S1 Informatika**) dan rekam jejak profesional/teknis.
- **Aturan Elemen Wajib per Halaman Konten:**
  1. **Foto Dokumentasi / Visual Bukti** dengan ukuran rasio bervariasi (*portrait*, *landscape*, *square*) yang adaptif.
  2. **Logo Tech Stack** resmi (SVG) yang relevan pada bagian/proyek tersebut.
  3. **Logo Perusahaan / Institusi** pada bagian edukasi, pengalaman kerja, pelatihan, dan sertifikasi.
  4. **Penekanan Kata Penting (`**bold**`)** pada metrik, peran, teknologi inti, dan dampak kerja agar berkesan tegas dan meyakinkan.

---

## 3. Arsitektur Halaman & Struktur Navigasi (6 Bagian Utama)

Setiap bagian utama menjadi item pada **Top Persistent Pill Navbar** yang mendukung:
- **Web Mode:** *Smooth routing / section navigation* (`/`, `/profile`, `/experience`, `/projects`, `/projects/:slug`, `/achievements`, `/certifications`).
- **Slide / PPT Mode:** Lompat langsung ke slide awal bagian tersebut (rasio terkunci `16:9` / `1920x1080`).

| Kode | Nama Navbar | Estimasi Hal (Slide) | Isi & Komponen Kunci |
| :--- | :--- | :---: | :--- |
| **Bag 1** | `HOME` / Cover | **1 Hal** | Tipografi raksasa **PORTFOLIO** di belakang foto diri *cutout* (no-BG), nama lengkap berjarak tegas (**HAIDAR DZAKY MUSYAFFA**), email (`haidardzaky333@gmail.com`), dan **Universitas Sebelas Maret**. |
| **Bag 2** | `PROFILE` | **3 Hal** | **Hal 2.1 (About Me):** Headline `HELLO, I'M HAIDAR!`, ringkasan profesional dengan **bold keywords**, foto *cutout* besar + aksen geometris, kontak & sosial media (LinkedIn, GitHub, Email, WhatsApp).<br>**Hal 2.2 (Formal Education):** Fokus **Universitas Sebelas Maret (UNS)** — *Bachelor of Computer Science (Informatics)*, **GPA 3.40/4.00** (2022–2026), publikasi ilmiah *Semantic K-Partitioned in Rotated Isolation Forest for Anomaly Detection* + logo UNS + kolase foto dokumentasi.<br>**Hal 2.3 (Skills & Tech Stack):** Foto *cutout* aktivitas, grid **Logo Tech Stack** (PHP, JS, Python, SQL, Laravel, React, FastAPI, Docker, Jenkins, GCP, MySQL, PostgreSQL, SQLite, Firestore, Git, GitHub, n8n), kartu **Technical Skills** & **Soft Skills**. |
| **Bag 3** | `EXPERIENCE` | **1–2 Hal** | **Professional Experience:**<br>1. **Dexza Purnama – Solo** (*Web Developer Intern*, Feb 2026 – May 2026) — sistem katalog digital & web profil perusahaan yang dioptimasi.<br>2. **Kamar Pelajar – Remote (Sweden)** (*IT Intern*, Jan 2026 – Mar 2026) — modul *Reservation, Booking, & CRM* dengan *automated tracking*.<br>Dilengkapi slot logo perusahaan, logo tech stack, dan grid foto dokumentasi bervariasi. |
| **Bag 4** | `PROJECTS` | **5 Hal** *(1 Cover + 4 Project)* | **Hal 4.0:** Section Divider `PROJECT PORTFOLIO` + foto *cutout*.<br>**Hal 4.1 (`market-dashboard`):** **Market Intelligence Dashboard (Indonesian Stocks)** — React.js, FastAPI, Prisma.<br>**Hal 4.2 (`dollar-katalog`):** **Dollar Katalog (Furniture Catalog & Inventory Platform)** — Laravel, MySQL.<br>**Hal 4.3 (`klinik`):** **Klinik (Hospital Queue & Management System)** — Laravel, Midtrans.<br>**Hal 4.4 (`skinpal`):** **Skinpal Application** — FastAPI, Cloud Run, Cloud Storage, Firestore.<br>*Setiap halaman project memiliki **Interactive Box Thumbnail** untuk route ke halaman detail / website inti.* |
| **Bag 5** | `ACHIEVEMENTS` | **1 Hal** | **Achievement & Non-Formal Training:**<br>1. **IDCamp (Indosat Ooredoo Hutchison)** — *DevOps Engineer Program Awardee* (**Top 75 finalists dari 1,000+ peserta**).<br>2. **Bangkit Academy (Google, GoTo, Traveloka)** — *Cloud Computing Specialization* (MSIB Cohort, peraih **Google Associate Cloud Engineer**).<br>Dilengkapi logo penyelenggara & foto dokumentasi. |
| **Bag 6** | `CERTIFICATIONS` | **2 Hal** *(1 Cert + 1 Closing)* | **Hal 6.1:** Showcase Sertifikasi Utama (**Associate Cloud Engineer – Google Cloud** dengan link Credly, **DevOps & Backend – IDCamp & Dicoding**, **Cloud Computing – Bangkit**, serta **25+ Course Certificates** dari Coursera, Dicoding, Udemy).<br>**Hal 6.2:** Penutup `THANK YOU — LET'S WORK TOGETHER` dengan foto *cutout* & tombol kontak langsung. |

---

## 4. Sistem Manajemen Aset Otomatis (Auto-Replace Asset Pipeline)

Karena foto asli dan logo perusahaan akan dimasukkan menyusul oleh pemilik portofolio, sistem menggunakan struktur folder deterministik di `public/portfolio/` yang dihubungkan ke `src/data/portfolioData.ts`:

```text
public/portfolio/
├── portraits/          # Foto diri tanpa background (.png/.webp transparan)
├── education/          # Dokumentasi kuliah/riset UNS
├── experience/         # Dokumentasi magang Dexza Purnama & Kamar Pelajar
├── projects/           # Thumbnail utama & screenshot tiap project (market-dashboard, dollar-katalog, klinik, skinpal)
├── achievements/       # Dokumentasi IDCamp & Bangkit Academy
├── certifications/     # Gambar sertifikat Google Cloud, Dicoding, Bangkit, dll.
└── logos/
    ├── companies/      # Logo UNS, Dexza Purnama, Kamar Pelajar, IDCamp, Bangkit, Google Cloud
    └── tech/           # SVG resmi tech stack (sudah disediakan otomatis)
```

- Selama masa pengembangan, setiap slot telah terisi *placeholder SVG terukur* (menampilkan nama file & rasio ideal).
- Saat pengguna mengganti file dengan nama yang sama di `public/portfolio/...` (atau mengubah ekstensi di `portfolioData.ts`), tampilan PPT maupun Web otomatis ter-update tanpa perlu mengubah kode komponen React.

---

## 5. Spesifikasi Teknis & Tooling (Design Engineering Stack)

1. **Core Framework:** React 19 + Vite 8 + Tailwind CSS 3.4 (mendukung modul TypeScript `.ts`/`.tsx` secara native di Vite).
2. **Routing:** `react-router-dom` untuk perpindahan antar-section navbar, halaman detail `/projects/:slug`, serta *query mode* `?mode=deck` (tampilan slide 16:9 penuh untuk ekspor PPT/PDF).
3. **Motion & Choreography:** **GSAP (`gsap` + `@gsap/react` + `ScrollTrigger`)** dengan kurva *easing* tegas (`power3.out` / `expo.out`), mendukung `prefers-reduced-motion` dan *instant state* saat mode cetak/ekspor PPT.
4. **AI Design Engineering Loop:**
   - **`grab@latest` (React Grab):** Memungkinkan klik elemen langsung di browser lokal untuk menyalin *file path & line number* komponen ke AI agent.
   - **Context7 MCP:** Mengambil dokumentasi versi terbaru untuk React 19, GSAP, React Router, dan Tailwind.
   - **Playwright:** Pengujian E2E navigasi route, validasi responsivitas variabel ukuran foto, serta *automated screenshot/PDF slide deck export* ukuran `1920x1080`.

---

## 6. Tahapan Eksekusi (Roadmap)

1. **Milestone 1 — Foundation & Specs (Selesai di tahap ini):**
   - Branch `feat/creative-portfolio`, `PRD.md`, `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, `.agents/skills/`, `.claude/rules/`, `.mcp.json`, aset logo tech stack, *placeholder* foto, dan `src/data/portfolioData.ts`.
2. **Milestone 2 — PPT Deck Prototype / 16:9 Slide Layout:**
   - Membangun tampilan 13–14 slide presisi `16:9` dari `portfolioData.ts` (dan/atau generator `.pptx` via `pptxgenjs` bila dibutuhkan file PowerPoint editable).
3. **Milestone 3 — Full React Web Conversion & Project Routes:**
   - Implementasi *responsive web layout*, *Navbar routing*, halaman detail keempat project + link live app, serta koreografi animasi GSAP.
4. **Milestone 4 — Visual QA & Production Merge:**
   - Audit visual dengan Playwright & React Grab, penggantian foto dokumentasi asli, lalu merge ke `main` untuk auto-deploy Vercel.

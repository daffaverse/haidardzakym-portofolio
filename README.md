# Portofolio Digital — Coming Soon

Portofolio digital pribadi yang saat ini menampilkan halaman **Coming Soon**. Project ini dibangun menggunakan **React** + **Vite** + **Tailwind CSS**, dan di-deploy secara gratis via **Vercel**.

## 🚀 Tech Stack

- **[React 19](https://react.dev/)** — UI library
- **[Vite](https://vite.dev/)** — Build tool & dev server
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework
- **JavaScript** (ES Modules)
- **[Vercel](https://vercel.com/)** — Hosting & CI/CD

## 📁 Struktur Folder

```
.
├── public/                  # Static assets (favicon, dll.)
├── src/
│   ├── components/          # Komponen reusable
│   │   ├── ComingSoon.jsx   # Halaman utama (Coming Soon)
│   │   ├── Footer.jsx       # Footer dengan copyright & sosmed
│   │   └── SocialLinks.jsx  # Komponen link sosmed
│   ├── assets/              # Gambar/icon (saat ini kosong, untuk konten masa depan)
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind directives & global styles
├── index.html               # HTML entry
├── tailwind.config.js       # Konfigurasi Tailwind (tema, warna, animasi)
├── postcss.config.js        # PostCSS pipeline
├── vite.config.js           # Konfigurasi Vite
└── package.json
```

## 🛠️ Cara Develop Lokal

Prasyarat: Node.js 18+ dan npm.

```bash
# Install dependencies
npm install

# Jalankan dev server (http://localhost:5173)
npm run dev

# Build production bundle (output di folder dist/)
npm run build

# Preview hasil build secara lokal
npm run preview

# Lint check
npm run lint
```

## 🌐 Deployment

Project ini di-deploy ke Vercel dengan **auto-deploy dari GitHub**:

1. Setiap `git push` ke branch `main` akan otomatis trigger build & deploy
2. Vercel auto-detect Vite config:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Setiap Pull Request akan otomatis di-preview di URL unik

### Cara Deploy Manual / Pertama Kali

1. Push repo ke GitHub
2. Buka https://vercel.com → "Add New Project" → Import repo
3. Klik "Deploy" → Vercel akan handle sisanya

## 📝 Roadmap Pengembangan

Saat ini hanya halaman Coming Soon. Section yang akan ditambahkan bertahap:

- [ ] **Hero** — Perkenalan singkat + foto profil
- [ ] **About** — Bio & cerita singkat
- [ ] **Projects** — Showcase project pribadi/kampus/magang
- [ ] **Skills** — Tech stack & kemampuan
- [ ] **Certificates** — Sertifikat Maganghub & lainnya
- [ ] **Contact** — Form atau link kontak

Struktur folder sudah disiapkan untuk tinggal tambah file di `src/components/` tanpa refactor besar.

## 📄 Lisensi

MIT — Bebas digunakan untuk portfolio personal.

---

Dibuat dengan ♥ menggunakan React + Tailwind CSS.

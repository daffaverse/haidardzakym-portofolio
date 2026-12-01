# Design System & Engineering Specification (`DESIGN.md`)
## Aesthetic Direction: **Light Architectural Forest & Forge** *(Minimalist, Elegant, Masculine — 100% Light Canvas)*

Dokumen ini menjadi pedoman visual tunggal (*Design System*) untuk **Slide PPT** maupun **Website React.js** portofolio Haidar Dzaky Musyaffa, dengan dukungan **2 Bahasa (Default: English `EN` | Toggle: Bahasa Indonesia `ID`)**.

---

## 1. Aturan Kanvas Utama: **100% Light Editorial Surface (Tanpa Background Hitam / Abu Gelap)**

- **TIDAK ADA halaman ataupun komponen kartu/chip yang menggunakan background hitam pekat atau abu-abu gelap.**
- Seluruh halaman, kartu pengalaman, *tech stack chips* (termasuk *Core Academic Tools*, *Project Stack*, dan *Skills Grid*), hingga kotak sertifikasi menggunakan **permukaan terang (*Warm Alabaster / Soft Ivory*)** atau **semi-transparan halus** yang dibedakan dari background halaman menggunakan **garis pembatas tegas (*crisp hairline border*)**.
- Warna **Hitam (`#111513` Obsidian Ink)** digunakan murni untuk **ketegasan tipografi utama, penekanan kata penting (`**bold**`), dan kontras ikon**, sehingga keseluruhan tampilan tetap bersih, maskulin, terang, dan sangat mudah dibaca.

### Psikologi Warna (Hijau + Putih Krem + Tinta Hitam + Sentuhan Macho Tembaga)
1. **Warm Alabaster Cream (`#F4F1EA` — Main Canvas) & Crisp Ivory (`#FAF8F4` — Card/Chip Surface):**
   - Putih gading arsitektural yang bersih, hangat, minimalis, dan elegan. Kartu/chip menggunakan `#FAF8F4` (atau transparan di atas `#F4F1EA`) dengan border `#C8C2B4` / `#2D6A4F` sehingga tetap terpisah jelas tanpa perlu blok warna gelap.
2. **Deep Cypress / British Racing Green (`#1B4332` & `#245A43`):**
   - Memancarkan **kematangan teknis, stabilitas infrastruktur (*Cloud & DevOps*), dan otoritas eksekutif**. Digunakan untuk tipografi poster raksasa (`PORTFOLIO`, `EDUCATION`, `PROJECT`, `THANK YOU`), *active pill navbar*, dan aksen lingkaran potret.
3. **Obsidian Ink (`#111513`):**
   - Digunakan untuk **judul konten dan kata kunci penting yang di-bold** di atas permukaan terang (rasio kontras AAA `16.4 : 1`), didampingi *Muted Slate* (`#4A534E`) untuk teks reguler agar kata bold langsung menonjol tegas.
4. **Sentuhan Warna "Macho" — Burnished Copper / Forge Bronze (`#C86D3B` & Deep Copper `#B25624`):**
   - Memberikan karakter **industrial, berani (*assertive*), dan maskulin** (aturan fokus 10%: *header accent tick*, nomor project `PROJECT 01.`, penanda *bullet*, garis bawah aktif, dan tombol *route*).

### Token Warna Resmi (CSS Variables & Tailwind)

| Token Name | Hex | Fungsi Utama |
| :--- | :--- | :--- |
| `bg-alabaster` | `#F4F1EA` | **Background utama seluruh halaman/slide (100% terang)** |
| `bg-surface` | `#FAF8F4` | Permukaan terang kartu, kotak *tech stack*, & bingkai dokumentasi |
| `bg-surface-tinted` | `#EAE5D9` | Permukaan sekunder halus (aksen band belakang judul / hover chip) |
| `border-subtle` | `#C9C3B5` | Garis pembatas utama kartu, *tech stack chips*, & pemisah *header-body* |
| `brand-forest` | `#1B4332` | Teks poster besar, *active pill navbar*, lingkaran geometris potret |
| `brand-pine` | `#2D6A4F` | Garis pembatas sekunder bernuansa hijau teknis |
| `accent-copper` | `#C86D3B` | **Sentuhan Macho:** Badge nomor project, *bullet*, *header accent*, CTA |
| `accent-copper-deep` | `#B25624` | Teks aksen tembaga di atas latar terang (memenuhi kontras baca WCAG AA+) |
| `text-ink` | `#111513` | Teks judul & **kata penting (`**bold**`)** |
| `text-ink-muted` | `#4A534E` | Teks deskripsi reguler (non-bold) |

---

## 2. Struktur Header, Garis Bantu Pemisah, & Footer

1. **Header & Garis Bantu (*Header-to-Body Guide Line*):**
   - Setiap halaman konten memiliki area **Header** di bagian atas berisi **Top Persistent Pill Navbar** (kiri), indikator seksi / tombol ganti bahasa **`EN | ID`** (kanan), diikuti **garis bantu horizontal tipis (`1px` / `0.75pt` warna `#C9C3B5` dengan aksen pendek `#C86D3B` di sisi kiri)** untuk memisahkan secara tegas area *Header* dan *Body*.
2. **Footer Bersih Tanpa Blok Gelap:**
   - Pada halaman Cover (Slide 1) dan Penutup, teks kontak bawah (`haidardzaky333@gmail.com` di kiri bawah & `Universitas Sebelas Maret` di kanan bawah) berdiri langsung secara bersih di atas kanvas terang **tanpa blok bar gelap yang menutup kaki potret**.

---

## 3. Sistem Bilingual (`EN` Default | `ID` Konversi Halus)

- **Default (`en`):** Seluruh judul, ringkasan profil, poin pengalaman kerja, deskripsi project, pencapaian, sertifikasi, dan navigasi ditulis dalam **Bahasa Inggris profesional yang natural dan presisi** (tanpa campuran kata Indonesia).
- **Konversi Bahasa Indonesia (`id`):** Tersedia versi **Bahasa Indonesia yang baik, lugas, dan profesional** (istilah teknis baku industri seperti *Cloud Run*, *CI/CD pipeline*, *RESTful API*, *webhook* tetap dipertahankan secara natural).
- Di **React Web**, pengguna dapat mengganti bahasa secara instan lewat sakelar `EN | ID` di Navbar. Di **Generator PPT**, tersedia `npm run pptx` (default English) dan `npm run pptx:id` (versi Bahasa Indonesia).

---

## 4. Komponen Tech Stack, Dokumentasi Bervariasi, & Animasi GSAP

1. **Tech Stack Chips (Terang / Transparan Ber-Border):**
   - Menggunakan latar terang `#FAF8F4` (atau transparan tipis di atas `#F4F1EA`) dengan garis tepi `1px solid #C9C3B5` (atau `#2D6A4F`), ikon SVG resmi di sisi kiri, dan teks `#111513` tegas di sisi kanan.
2. **Foto Dokumentasi Ukuran Bervariasi:**
   - Dibingkai dengan latar terang `#FAF8F4` dan garis batas tipis `#C9C3B5`, menghormati `aspectHint` (`landscape`, `portrait`, `square`, `contain`) tanpa *stretching*.
3. **Koreografi GSAP:**
   - Hanya menganimasikan `transform` dan `opacity` (`power3.out`), menghormati `prefers-reduced-motion` dan `?print=true`.

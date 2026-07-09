# 🎵 EchoWave Playlist Manager

> "Manage Your Music, Organize Your Vibes."

EchoWave Playlist Manager adalah aplikasi web frontend untuk mengelola playlist musik pribadi. Aplikasi ini dibangun sebagai tugas implementasi **CRUD (Create, Read, Update, Delete)** menggunakan **HTML, CSS, dan JavaScript murni** — tanpa framework (React/Vue) dan tanpa Bootstrap — dengan seluruh data disimpan di **LocalStorage** browser, sehingga tidak memerlukan database atau backend sama sekali.

Desain aplikasi mengusung tema **modern, minimalis, futuristik, dark mode, blue neon, dan glassmorphism**, serta sudah **fully responsive** untuk desktop, laptop, tablet, dan smartphone.

---

## 📌 Fitur Utama

### ✅ CRUD Lengkap
| Fitur | Deskripsi |
|-------|-----------|
| **Create** | Form tambah lagu dengan validasi wajib isi di setiap field, dilengkapi notifikasi sukses (toast). |
| **Read** | Data lagu ditampilkan otomatis dalam tabel modern saat halaman dibuka, diambil langsung dari LocalStorage. |
| **Update** | Tombol Edit pada tiap baris akan mengisi form secara otomatis; perubahan langsung tersimpan dan tampil di tabel. |
| **Delete** | Tombol Hapus memunculkan popup konfirmasi sebelum data benar-benar dihapus. |

### ✨ Fitur Bonus
- 🔍 Search realtime berdasarkan judul lagu / nama artist
- 📊 Dashboard statistik: Total Lagu, Total Artist, Total Genre, Total Playlist/Album
- 💎 Efek Glassmorphism pada card, form, tabel, dan modal
- 🎬 Animasi hover, transisi halus (smooth animation), dan animasi baris tabel
- 🔔 Toast Notification untuk setiap aksi (tambah, edit, hapus, validasi gagal)
- 🗂️ Empty State saat playlist masih kosong atau hasil pencarian tidak ditemukan
- ⏳ Loading animation sederhana saat aplikasi pertama kali dibuka
- 📱 Fully Responsive (Desktop, Laptop, Tablet, Smartphone)

---

## 🎨 Desain & Tema

| Elemen | Nilai |
|--------|-------|
| Background | `#081C3A` |
| Primary | `#3B82F6` |
| Secondary | `#60A5FA` |
| Text | `#FFFFFF` |
| Gaya | Dark Mode, Blue Neon, Glassmorphism |
| Font | Space Grotesk (display), Inter (body) |

---

## 🗂️ Struktur Folder

```
EchoWave-CRUD/
│── index.html          # Struktur halaman (Navbar, Hero, Dashboard, Form, Search, Tabel, Footer)
│── style.css            # Seluruh styling (glassmorphism, animasi, responsive)
│── script.js             # Logika CRUD & LocalStorage (ES6)
│── README.md            # Dokumentasi project
│
└── assets/
    ├── logo.png          # (opsional) logo aplikasi
    ├── background.jpg    # (opsional) gambar background tambahan
    ├── icons/             # (opsional) ikon-ikon custom
    └── music.png          # (opsional) ilustrasi musik
```

> Catatan: Folder `assets/` sudah disiapkan sebagai tempat aset visual tambahan. Aplikasi saat ini menggunakan emoji sebagai ikon sehingga dapat berjalan tanpa file gambar tambahan apa pun.

---

## 🧩 Data yang Dikelola

Setiap lagu pada playlist memiliki atribut:
- **Judul Lagu**
- **Nama Artist**
- **Genre**
- **Album**
- **Durasi** (format `mm:ss`, contoh: `03:45`)

---

## 🚀 Cara Menjalankan Project

### 1. Menjalankan secara lokal (Live Server)
1. Download / clone repository ini.
2. Buka folder `EchoWave-CRUD` menggunakan code editor (contoh: VS Code).
3. Install ekstensi **Live Server** (jika belum ada).
4. Klik kanan pada `index.html` → **Open with Live Server**.
5. Aplikasi akan terbuka otomatis di browser.

### 2. Menjalankan langsung tanpa Live Server
Cukup buka file `index.html` langsung menggunakan browser (double click), aplikasi tetap berjalan normal karena tidak memerlukan server/backend.

---

## ☁️ Deploy ke Vercel

1. Push seluruh folder project ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com) dan login menggunakan akun GitHub.
3. Klik **New Project**, lalu pilih repository `EchoWave-CRUD`.
4. Pada bagian *Framework Preset*, pilih **Other** (karena project ini murni HTML/CSS/JS statis).
5. Klik **Deploy** — tidak perlu konfigurasi build khusus karena tidak ada proses build.
6. Setelah selesai, aplikasi dapat diakses melalui URL yang diberikan Vercel.

---

## 💾 Tentang LocalStorage

- Seluruh data CRUD disimpan pada `localStorage` browser dengan key `echowave_playlist_data`.
- Data **tidak akan hilang** meskipun halaman di-refresh, browser ditutup, atau komputer dimatikan — selama browser & cache tidak dibersihkan secara manual.
- Karena berbasis LocalStorage, data bersifat **lokal per-browser** (tidak tersinkronisasi antar perangkat/browser lain).

Untuk mengosongkan seluruh data secara manual (misalnya untuk keperluan testing/demo ulang), jalankan perintah berikut di Console browser:
```js
localStorage.removeItem("echowave_playlist_data");
```

---

## 📸 Panduan Dokumentasi / Screenshot (Laporan Tugas)

Berikut alur yang disarankan untuk mengambil screenshot laporan CRUD:

1. **Create** — Isi form "Tambah Lagu Baru", klik tombol **+ Tambah Lagu**, screenshot toast notifikasi sukses dan baris baru pada tabel.
2. **Read** — Refresh halaman, screenshot tabel playlist yang otomatis menampilkan data tersimpan beserta dashboard statistik.
3. **Update** — Klik tombol **Edit** pada salah satu lagu, screenshot form yang otomatis terisi, ubah salah satu data, klik **Simpan Perubahan**, lalu screenshot hasil perubahan pada tabel.
4. **Delete** — Klik tombol **Hapus**, screenshot popup konfirmasi yang muncul, klik **Ya, Hapus**, lalu screenshot tabel setelah data hilang (atau Empty State jika data yang dihapus adalah satu-satunya data).

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — struktur semantik halaman
- **CSS3** — styling murni (custom properties, glassmorphism, animasi, responsive/media query)
- **JavaScript (ES6)** — logika CRUD, manipulasi DOM, LocalStorage API
- **Google Fonts** — Space Grotesk & Inter

Tidak ada dependency eksternal (framework/library) yang digunakan — project berjalan 100% sebagai static site.

---

## 👤 Catatan Pengembangan

Project ini dibuat untuk memenuhi tugas implementasi CRUD berbasis LocalStorage, dengan fokus pada:
- Struktur kode yang rapi & terkomentar (`index.html`, `style.css`, `script.js` terpisah).
- Validasi input pada form.
- User experience yang halus melalui animasi, toast notification, dan empty state.
- Desain visual yang konsisten dengan identitas *blue neon glassmorphism*.

Selamat menggunakan **EchoWave Playlist Manager**! 🎶

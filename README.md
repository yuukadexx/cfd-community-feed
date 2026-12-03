# CFD — Community Feed For Developer

CFD adalah prototipe website komunitas developer satu halaman (single-page app). Pengguna dapat menemukan developer, berbagi post dan diskusi teknis, mengelola proyek kolaborasi, melihat layanan, serta mengikuti event komunitas.

> **Status:** prototipe frontend. Login, pendaftaran, OTP, approval, RSVP, pesan, dan penyimpanan data hanya simulasi di browser. Belum ada backend, database, pengiriman email, pembayaran, atau autentikasi/otorisasi produksi.

## Fitur

### Website publik

- Halaman Home dan About.
- Direktori developer dengan pencarian, filter keahlian, availability, dan portfolio.
- Profil developer dengan pengaturan visibilitas informasi.
- Showcase proyek dan studi kolaborasi.
- Studio pengembangan, tim, dan marketplace layanan developer.
- Formulir inquiry proyek individu atau tim.
- Kalender event, detail acara, dan RSVP demonstrasi.

### Workspace komunitas

- Dashboard dengan ringkasan proyek, diskusi, dan notifikasi.
- Community Feed: post teks, kode, tautan, gambar, tag, dan mention; like, komentar, repost, bookmark, kategori, serta tab feed.
- Diskusi teknis dan Q&A dengan balasan, kategori, filter, dan best answer.
- Proyek kolaborasi: anggota tim, progress, status, catatan, visibilitas, dan pengajuan showcase.
- Direktori anggota, pesan langsung, event, dan notifikasi.
- Halaman personal untuk mengedit profil, layanan, portfolio, availability, dan privasi.

## Role demonstrasi

| Role | Akses pada prototipe |
| --- | --- |
| Guest | Halaman publik, membaca post publik, mengirim inquiry proyek, dan RSVP event demonstrasi. |
| Pending Member | Dashboard dan konten publik; fitur komunitas tertentu dibatasi sampai status disetujui. |
| Approved Member | Fitur workspace komunitas dan pengelolaan halaman/profil personal. |
| Project Lead | Akses Approved Member ditambah kontrol manajemen proyek dan persetujuan showcase di antarmuka. |

Tidak ada role admin/moderator sungguhan. Tombol approval akun pending adalah simulasi dan dapat digunakan oleh akun itu sendiri. Jangan gunakan role atau data lokal ini untuk membatasi akses informasi sungguhan.

## Menjalankan website

Persyaratan: Python 3. Tidak ada dependensi Node.js yang perlu dipasang.

### Build CSS dan JavaScript terpisah

Jalankan dari folder utama proyek:

```powershell
python tools/build.py
```

Build membaca `index.html`, lalu menghasilkan `dist/index.html` beserta file CSS dan JavaScript di `dist/css/` dan `dist/js/`. File `dist/index.html` adalah satu halaman website; file CSS/JS merupakan aset yang dimuat oleh halaman tersebut.

### Buka di browser

Bisa buka `dist/index.html` langsung. Untuk menjalankan server lokal di Windows PowerShell:

```powershell
python -m http.server 8003 --directory dist
```

Lalu buka <http://127.0.0.1:8003/>.

Untuk memakai Python Launcher Windows, `python` bisa diganti dengan `py`.

## Akun dan data demo

- Tombol **Instant Demonstration Accounts** pada halaman Login langsung membuka akun Approved Member, Project Lead, atau Pending Member.
- Pendaftaran menerima kode undangan demonstrasi `CFD-2026`.
- OTP demonstrasi selalu `482910`; tidak ada email sungguhan yang dikirim.
- Data aplikasi disimpan pada `localStorage` browser. Gunakan aksi reset demo di antarmuka untuk mengembalikan data awal.

## Struktur proyek

```text
.gitignore                  Ignore cache Python
index.html                 Sumber utama aplikasi satu halaman
tools/build.py             Build HTML menjadi output dengan CSS/JS terpisah
tools/patch_devspace.py    CSS tambahan untuk layout dan penyelarasan komponen
dist/index.html            Website hasil build
dist/css/                  CSS hasil pemisahan dan layout patch
dist/js/                   JavaScript hasil pemisahan
```

## Catatan pengembangan

- Aplikasi memakai hash routing dan JavaScript biasa; script berbagi global scope, bukan ES modules.
- Urutan CSS/JavaScript hasil build ditentukan oleh nomor awalan file.
- Sumber yang diedit adalah `index.html` di root. Jalankan build lagi setelah mengubahnya agar `dist/` ikut diperbarui.
- Sebelum penggunaan nyata, pindahkan autentikasi, validasi role, pemeriksaan hak akses per proyek, dan penyimpanan data ke backend yang tepercaya.

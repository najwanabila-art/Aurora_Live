AURORA LIVE - cara pakai & edit
================================
Jalankan : buka index.html di browser (butuh internet untuk jQuery, font, peta).

Struktur
  index.html, concert.html, auth.html, checkout.html, tickets.html
  css/style.css       -> semua gaya (diberi judul bagian; warna tema di :root paling atas)
  js/data.js          -> DATA konser, zona, dan CONFIG (edit di sini!)
  js/utils.js         -> fungsi bantu bersama (storage, format, menu, validasi, QR)
  js/pages/*.js       -> logika tiap halaman (home, concert, auth, checkout, tickets)
  js/main.js          -> menjalankan halaman yang aktif
  images/             -> poster konser

Mengganti gambar poster
  1. Taruh gambar (jpg/png/webp, rasio 4:5, mis. 800x1000) di folder images/
  2. Di js/data.js ubah  img: "images/nama-file.jpg"  pada konser terkait.
  Jika img kosong/salah, otomatis tampil gradien warna.

Menambah konser / genre
  Salin satu blok konser di js/data.js, ganti id, lalu isi genre (mis. "K-Pop").
  Filter genre di beranda terbentuk otomatis dari data.

Mengubah aturan
  CONFIG di js/data.js: waktu bayar, maks kursi, biaya layanan.

PANEL ADMIN (admin.html)
  Login     : satu halaman login (auth.html) untuk pelanggan DAN admin.
              Jika email/sandi cocok dengan CONFIG admin -> otomatis masuk panel admin.
              Menu 'Panel Admin' hanya tampil setelah admin login.
  Login demo : admin@auroralive.com / admin123  (ubah di CONFIG, js/data.js)
  CRUD       : Tambah, Edit, Hapus konser + upload poster + cari konser.
  Penyimpanan: LocalStorage browser. Data konser web otomatis mengikuti hasil admin.
  Reset data : tombol "Reset data" mengembalikan ke DEFAULT_CONCERTS di js/data.js.
  Catatan    : jika mengedit data.js setelah memakai admin, klik "Reset data" agar perubahan terbaca.

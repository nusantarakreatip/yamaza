# Website Yayasan Ma’roef Zainuddin — GitHub Pages

Website statis responsif yang dibuat ulang dengan implementasi kode orisinal berdasarkan struktur dan informasi publik dari situs referensi. Bukan salinan kode sumber internal situs referensi.

## Fitur
- Halaman utama dengan hero, pengenalan yayasan, lima lembaga, donasi, kabar, laporan bulanan, dan kontak.
- Navigasi responsif untuk desktop dan ponsel.
- Kartu lima lembaga pendidikan.
- Filter lembaga dan bulan laporan (saat ini menampilkan status belum tersedia; data laporan perlu diisi pengelola).
- Formulir kontak membuka aplikasi email pengguna.
- HTML, CSS, dan JavaScript murni; tanpa proses build atau dependensi.

## Jalankan lokal
Buka `index.html` di browser. Untuk hasil terbaik gunakan ekstensi Live Server atau server lokal sederhana.

## Deploy ke GitHub Pages
1. Buat repository baru di https://github.com/new.
2. Upload semua file di folder ini (`index.html`, `style.css`, `script.js`, `README.md`, `assets/`).
3. Buka **Settings → Pages** pada repository.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses selesai. Website akan tersedia di `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Kustomisasi sebelum publikasi
- Ganti teks profil, alamat, email, dan telepon jika diperlukan.
- Tambahkan logo resmi dan foto kegiatan ke folder `assets/`, lalu sesuaikan HTML/CSS.
- Untuk QRIS, simpan gambar resmi sebagai `assets/qris.png` dan ganti elemen `.qris-placeholder` di `index.html` dengan `<img src="assets/qris.png" alt="QRIS Yayasan" />`.
- Data pengurus, kabar, laporan, foto, dan alumni belum dimasukkan karena perlu materi resmi dari pengelola.
- Form kontak saat ini memakai `mailto:`. Untuk formulir yang benar-benar menyimpan pesan diperlukan layanan backend/form eksternal.

## Catatan
Halaman ini tidak mengumpulkan pembayaran, tidak menyimpan data formulir ke server, dan tidak menyediakan login/admin. Hindari menampilkan data pribadi siswa atau transaksi sensitif.

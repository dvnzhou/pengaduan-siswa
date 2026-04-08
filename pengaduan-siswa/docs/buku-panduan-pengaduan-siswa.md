# Buku Panduan Aplikasi Pengaduan Sarana Sekolah

## Daftar Isi
1. Pendahuluan
   1.1 Tentang Aplikasi  
   1.2 Jenis Pengguna  
   1.3 Cara Membuka Aplikasi  
2. Panduan Penggunaan untuk Siswa
   2.1 Login sebagai Siswa  
   2.2 Halaman Dashboard Siswa  
   2.3 Memahami Status Laporan  
   2.4 Melihat Daftar Laporan  
   2.5 Membuat Laporan Baru  
   2.6 Melihat Feedback Admin  
   2.7 Logout  
3. Panduan Penggunaan untuk Admin
   3.1 Login sebagai Admin  
   3.2 Halaman Dashboard Admin  
   3.3 Tab Laporan - Melihat dan Memfilter  
   3.4 Tab Laporan - Menanggapi dan Update Status  
   3.5 Tab Laporan - Menghapus Laporan  
   3.6 Tab Kategori - Mengelola Kategori  
   3.7 Tab Users - Mengelola Data Siswa  
   3.8 Logout  

---

## 1. Pendahuluan

### 1.1 Tentang Aplikasi
Aplikasi Pengaduan Sarana Sekolah adalah platform berbasis web untuk membantu siswa menyampaikan laporan terkait fasilitas sekolah (kebersihan, keamanan, prasarana, dan lain-lain) secara cepat, transparan, dan terdokumentasi.

### 1.2 Jenis Pengguna
- **Siswa**: membuat laporan, melihat status, dan membaca tanggapan admin.  
- **Admin**: meninjau laporan, memberi feedback, mengubah status, serta mengelola kategori dan data akun siswa.

### 1.3 Cara Membuka Aplikasi
1. Buka web browser (Chrome/Firefox/Edge).  
2. Masukkan alamat aplikasi (contoh: `http://localhost:5173`).  
3. Halaman Login akan muncul.

---

## 2. Panduan Penggunaan untuk Siswa

### 2.1 Login sebagai Siswa
1. Masukkan **NIS** dan **Password**.  
2. Klik **Login**.  
3. Jika berhasil, siswa diarahkan ke Dashboard Siswa.

### 2.2 Halaman Dashboard Siswa
Dashboard Siswa berisi:
- **Header**: nama siswa, NIS, dan tombol Logout.  
- **Tab**: Lapor, Daftar Laporan, Profil.  
- **Profil**: menampilkan data siswa (nama, email, NIS, kelas).  

### 2.3 Memahami Status Laporan
Status laporan yang tersedia:
- **menunggu**: laporan baru, belum diproses.  
- **proses**: laporan sedang ditangani admin.  
- **selesai**: laporan sudah ditangani dan selesai.  

### 2.4 Melihat Daftar Laporan
1. Klik tab **Daftar Laporan**.  
2. Gunakan kolom pencarian untuk memfilter laporan.  
3. Laporan ditampilkan dari yang paling baru di atas.  
4. Setiap laporan menampilkan:
   - Lokasi  
   - Kategori  
   - Status  
   - Keterangan  
   - Feedback (jika ada)  
   - Waktu dilaporkan dan waktu selesai (jika ada)

### 2.5 Membuat Laporan Baru
1. Klik tab **Lapor**.  
2. Isi data:
   - Lokasi  
   - Keterangan  
   - Pilih kategori  
3. Klik **Kirim Pengaduan**.  
4. Laporan masuk dengan status **menunggu**.

### 2.6 Melihat Feedback Admin
Jika admin memberikan tanggapan, isi feedback akan tampil di daftar laporan pada bagian **Feedback**.

### 2.7 Logout
1. Klik tombol **Logout** di kanan atas.  
2. Sistem akan keluar dan kembali ke halaman login.

---

## 3. Panduan Penggunaan untuk Admin

### 3.1 Login sebagai Admin
1. Masukkan akun admin (email/username) dan password.  
2. Klik **Login**.  
3. Admin diarahkan ke Dashboard Admin.

### 3.2 Halaman Dashboard Admin
Dashboard Admin berisi:
- **Ringkasan**: total user, total admin, total pengaduan, pengaduan selesai.  
- **Tab**: Laporan Aspirasi, Kelola User, Kelola Kategori.  

### 3.3 Tab Laporan - Melihat dan Memfilter
1. Tab **Laporan Aspirasi** menampilkan semua laporan siswa.  
2. Gunakan filter status dan kolom pencarian.  
3. Tabel menampilkan informasi:
   - Lokasi  
   - Kategori  
   - Siswa (NIS)  
   - Status  
   - Keterangan  
   - Waktu laporan & waktu selesai  
   - Feedback  

### 3.4 Tab Laporan - Menanggapi dan Update Status
1. Pilih status laporan (menunggu/proses/selesai).  
2. Isi **Feedback** untuk memberi tanggapan.  
3. Klik **Simpan**.  
4. Jika status diset **selesai**, laporan akan terkunci (tidak bisa diubah).

### 3.5 Tab Laporan - Menghapus Laporan
1. Klik tombol **Hapus** pada laporan.  
2. Konfirmasi penghapusan.  
3. Data laporan akan terhapus permanen.

### 3.6 Tab Kategori - Mengelola Kategori
1. Tambah kategori baru (contoh: Kebersihan, Keamanan, Prasarana).  
2. Edit atau hapus kategori yang ada.  

### 3.7 Tab Users - Mengelola Data Siswa
1. Tambah akun siswa baru (username, email, password, NIS, kelas).  
2. Edit data siswa yang sudah ada.  
3. Hapus akun jika diperlukan.  

### 3.8 Logout
1. Klik **Logout** di header dashboard.  
2. Sistem kembali ke halaman login.

---

**Catatan:**  
Panduan ini sudah menyesuaikan fitur aplikasi Pengaduan Sarana Sekolah yang saat ini ada di proyek.

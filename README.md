# Kalkulator THR Indonesia (Bento Edition) 🌙💰

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Kalkulator THR** adalah alat bantu berbasis web untuk menghitung estimasi Tunjangan Hari Raya Keagamaan secara presisi sesuai dengan regulasi ketenagakerjaan di Indonesia (Permenaker No. 6 Tahun 2016 & PP No. 36 Tahun 2021).

Dibuat dengan antarmuka modern, aplikasi ini memudahkan karyawan maupun HR untuk melakukan simulasi perhitungan tanpa perlu rumus manual yang rumit.

## ✨ Fitur Utama
- **Hitung Presisi**: Otomatis membedakan perhitungan Masa Kerja ≥ 12 bulan (Penuh) dan 1–11 bulan (Proporsional).
- **Export Resi**: Unduh hasil perhitungan dalam bentuk gambar (PNG) yang elegan untuk disimpan atau dibagikan.
- **Modern UI**: Desain Bento Grid dengan efek Glassmorphism dan latar belakang ambient yang dinamis.
- **Live Currency**: Input angka otomatis diformat ke Rupiah (IDR) secara real-time.
- **Mobile Friendly**: Responsif untuk berbagai ukuran layar.

## 📸 Tampilan Aplikasi
<img width="1191" height="945" alt="Screenshot 2026-03-04 030556" src="https://github.com/user-attachments/assets/6c472625-8602-4337-9fc0-b1d60b4070b5" />

*Tampilan utama dan hasil perhitungan Kalkulator THR.*

<img width="960" height="1344" alt="Resi_THR_1772569496166" src="https://github.com/user-attachments/assets/91f7f5fe-fd4e-493e-bbed-bf065f7d249d" />

*Contoh resi THR yang dapat diunduh dalam format PNG.*

## ⚖️ Dasar Hukum Perhitungan
Aplikasi ini mengikuti pedoman resmi dari regulasi ketenagakerjaan Indonesia:

### 📜 Regulasi yang Digunakan

| No | Peraturan | Keterangan |
|----|-----------|------------|
| 1 | **Peraturan Menteri Ketenagakerjaan No. 6 Tahun 2016** | Tentang Tunjangan Hari Raya Keagamaan Bagi Pekerja/Buruh di Perusahaan |
| 2 | **Peraturan Pemerintah No. 36 Tahun 2021** | Tentang Pengupahan (Pasal 54-57) |

### 📋 Ketentuan Perhitungan

1. **Masa kerja ≥ 12 bulan**  
   Berhak mendapatkan **1 bulan upah** (Gaji Pokok + Tunjangan Tetap).

2. **Masa kerja 1–11 bulan**  
   Dihitung proporsional dengan rumus:  
   ```
   (Masa Kerja / 12) × 1 Bulan Upah
   ```

3. **Masa kerja < 1 bulan**  
   Belum berhak mendapatkan THR.

### 💡 Komponen Upah yang Dihitung
- ✅ **Gaji Pokok**
- ✅ **Tunjangan Tetap** (tunjangan yang diberikan secara tetap setiap bulan)
- ❌ **Tunjangan Tidak Tetap** (bonus, insentif, uang lembur, dll.)

## 🚀 Cara Penggunaan

### Cara 1: Download Langsung (Untuk Pengguna Umum)
1. Download/unduh repository ini dalam format ZIP.
2. Ekstrak file ZIP yang sudah diunduh.
3. Buka folder hasil ekstrak.
4. Klik dua kali pada file **`index.html`** untuk membuka aplikasi di browser (Chrome, Firefox, Edge, dll).

### Cara 2: Clone Repository (Untuk Developer)
1. Buka terminal/command prompt.
2. Clone repository ini dengan perintah:
   ```bash
   git clone [<url-repository>](https://github.com/fadhilramadan/Kalkulator-THR.git)
   ```
3. Buka folder hasil clone.
4. Klik dua kali pada file **`index.html`** untuk membuka aplikasi di browser.

### Setelah Aplikasi Terbuka
1. Masukkan **Nama Karyawan**.
2. Masukkan **Tanggal Mulai Kerja** dan **Tanggal Hari Raya**.
3. Masukkan jumlah **Gaji Pokok** dan **Tunjangan Tetap** (jika ada).
4. Klik tombol **"Hitung THR Saya"**.
5. Hasil perhitungan akan muncul di layar.
6. Untuk menyimpan hasil, klik tombol **Download PNG** di bagian hasil.

## 🛠️ Teknologi yang Digunakan
- **HTML5 & CSS3**: Custom Bento Grid & Glassmorphism.
- **Vanilla JavaScript (ES6)**: Logika perhitungan dan manipulasi DOM.
- **html2canvas**: Digunakan untuk fitur ekspor gambar/resi.

## 📄 Lisensi
Proyek ini dilisensikan di bawah **MIT License**. Anda bebas menggunakan, memodifikasi, dan mendistribusikan kode ini untuk keperluan pribadi maupun komersial.

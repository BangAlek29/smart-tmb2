# Smart TMB - TransMetro Bandung Simulation

Sistem monitoring dan simulasi bus TransMetro Bandung secara real-time dengan teknologi AI.

## 🚌 Fitur Utama

### 1. **Simulasi Bus Real-time**
- Bus bergerak mengikuti rute TransMetro Bandung yang sebenarnya
- Posisi bus diperbarui secara real-time dengan animasi yang smooth
- Kecepatan bus dapat disesuaikan (15-45 km/h)

### 2. **Sistem Halte Pintar**
- Bus akan **melewati halte kosong** tanpa berhenti (tetap mengikuti jalur)
- Bus akan **berhenti otomatis** di halte yang memiliki banyak penumpang (≥5 orang)
- Penumpang di setiap halte berubah secara dinamis

### 3. **Peta Interaktif**
- Peta menggunakan Leaflet dengan OpenStreetMap
- Menampilkan posisi bus real-time (marker merah dengan ikon 🚌)
- Menampilkan semua halte dengan indikator jumlah penumpang
- Jalur rute yang akan ditempuh bus ditampilkan dengan garis putus-putus biru

### 4. **Panel Informasi**
- **Info Bus**: Kapasitas penumpang, kecepatan, status (bergerak/berhenti)
- **Statistik Real-time**: Progress rute, total penumpang menunggu, demand per halte
- **Daftar Halte**: Status setiap halte (posisi bus, akan berhenti, sudah dilewati)

### 5. **Sistem Notifikasi**
- Notifikasi real-time saat bus:
  - Tiba di halte
  - Mengambil penumpang
  - Penumpang turun dari bus
- Notifikasi menghilang otomatis setelah 5 detik

### 6. **Panel Kontrol**
- **Play/Pause**: Menjalankan atau menghentikan simulasi
- **Reset**: Mengatur ulang posisi bus dan penumpang secara acak
- **Pengaturan Kecepatan**: 4 level kecepatan (Lambat, Normal, Cepat, Sangat Cepat)

## 🗺️ Data Halte

Aplikasi menggunakan data **46 halte TransMetro Bandung** yang sebenarnya:
- Koordinat GPS akurat untuk setiap halte
- Nama halte sesuai dengan yang ada di lapangan
- Rute dari Cibeureum hingga Cibiru

## 🎯 Algoritma Pintar

### Logika Perhentian Bus:
1. Bus akan memeriksa halte berikutnya (maksimal 10 halte ke depan)
2. Jika halte memiliki ≥5 penumpang, bus akan memasukkannya ke daftar tujuan
3. Bus akan melewati halte yang memiliki <5 penumpang
4. Jika tidak ada halte dengan ≥5 penumpang, bus akan berhenti di 2 halte terdekat

### Simulasi Penumpang:
- Penumpang naik bus sesuai kapasitas yang tersedia
- Beberapa penumpang turun di setiap halte secara acak
- Jumlah penumpang di halte berubah secara dinamis

## 🛠️ Teknologi yang Digunakan

- **Next.js 15** - React framework untuk pengembangan web
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Leaflet** - Library peta interaktif open-source
- **React Leaflet** - Komponen React untuk Leaflet

## 🚀 Cara Menjalankan

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan development server:**
   ```bash
   npm run dev
   ```

3. **Buka browser dan akses:**
   ```
   http://localhost:3000
   ```

## 📱 Fitur Responsif

Aplikasi dirancang responsif untuk berbagai ukuran layar:
- **Desktop**: Layout 3 kolom dengan peta besar
- **Tablet**: Layout 2 kolom dengan peta medium
- **Mobile**: Layout 1 kolom dengan peta yang dapat di-scroll

## 🎨 Color Coding

### Status Halte:
- 🔵 **Biru**: Posisi bus saat ini
- 🟢 **Hijau**: Bus akan berhenti di halte ini
- 🔴 **Merah**: Halte dengan demand tinggi (≥15 penumpang)
- 🟡 **Kuning**: Halte dengan demand sedang (5-14 penumpang)
- ⚪ **Abu-abu**: Halte dengan demand rendah (<5 penumpang)

### Status Bus:
- 🔴 **Merah**: Marker bus di peta
- 🟢 **Hijau**: Simulasi berjalan
- 🔴 **Merah**: Simulasi berhenti

## 📊 Metrics yang Ditampilkan

- Total halte dalam rute
- Total penumpang yang menunggu
- Jumlah halte berdasarkan tingkat demand
- Progress perjalanan bus
- Kapasitas bus dan okupansi
- Kecepatan rata-rata bus

## 🔧 Kustomisasi

Aplikasi ini dapat dikustomisasi untuk:
- Rute bus TransMetro lainnya
- Algoritma perhentian yang berbeda  
- Integrasi dengan API real-time
- Sistem prediksi berbasis AI
- Optimisasi rute dinamis

---

**Dibuat untuk meningkatkan efisiensi sistem transportasi publik TransMetro Bandung** 🚌✨

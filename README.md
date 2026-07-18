# Survival Anak Kos - Kalkulator Bertahan Hidup Tanggal Tua

Aplikasi web **Survival Anak Kos** adalah kalkulator dan perencana anggaran interaktif yang dirancang khusus untuk mahasiswa (terutama di Yogyakarta dan sekitarnya) agar dapat bertahan hidup di tanggal tua dengan jatah bulanan yang menipis. Aplikasi ini mendistribusikan uang Anda ke belanja modal pokok awal (seperti beras, telur, mi) jika memiliki rice cooker/magic com, menghitung sisa lauk harian matang yang rasional, memberikan tips taktis survival, serta menyediakan jurnal harian terintegrasi untuk melacak pengeluaran riil Anda.

## 📸 Pratinjau Aplikasi

![Banner Pratinjau](./readme-preview.png)

---

## 💡 Tentang Aplikasi (About)

Kehidupan mahasiswa sering kali dihadapkan pada situasi kritis di akhir bulan dengan sisa saldo yang ekstrem (misalnya Rp97.000 atau Rp133.000 untuk bertahan 10 hari). 

Aplikasi ini menyederhanakan perhitungan matematis rumit untuk bertahan hidup dengan membagi anggaran harian secara cerdas. Dilengkapi sistem pendeteksi **tingkat keparahan survival**, aplikasi akan otomatis mengaktifkan status warna visual tertentu (Hijau, Kuning, Oranye, Merah Berdenyut) beserta tips kearifan lokal yang paling pas untuk memandu mahasiswa melewati masa kritis hingga kiriman uang berikutnya tiba.

---

## ✨ Fitur Utama

- **Kalkulator Survival Dinamis:** Menghitung sisa anggaran harian secara real-time berdasarkan nominal saldo, sisa hari, kepemilikan alat masak, stok makanan, serta indeks biaya hidup kota setempat (Jogja, Malang, Bandung, Depok, Jakarta).
- **Detektor Level Krisis (Survival Tier):**
  - 🟢 **Mode Standar (Aman):** Budget memadai untuk makan teratur 3x sehari.
  - 🟡 **Mode Hemat (Waspada):** Budget ketat, perlu membatasi es teh manis atau jajan.
  - 🟠 **Mode Kritis (Siaga):** Mengharuskan pembelian bahan pokok mentah untuk dimasak di kos.
  - 🔴 **Mode Ekstrem (Darurat):** Memerlukan taktik darurat (puasa sunnah, kuah warteg gratis, berburu nasi kotak seminar).
- **Rencana Belanja Modal Awal (Shopping List):** Mengalkulasi kebutuhan pokok awal secara dinamis (beras, telur, mi instan) untuk mengamankan karbohidrat dan protein di kosan jika Anda memiliki rice cooker.
- **Jurnal Logbook Harian (Daily Tracker):** Checklist harian interaktif untuk mencatat pengeluaran riil Anda setiap harinya. Dilengkapi indikator keberhasilan (sukses bertahan di bawah budget lauk atau jebol) serta sinkronisasi data otomatis ke **LocalStorage** browser agar progres tidak hilang saat halaman dimuat ulang.
- **Tips Survival Cerdas:** Kumpulan saran praktis taktis (seperti merebus telur langsung di atas beras rice cooker, puasa sunnah, resep kosan) yang disaring dinamis sesuai dengan tingkat krisis budget Anda.

---

## 🛠️ Fitur & Tampilan Aplikasi

| Jurnal Pengeluaran Harian | Tips & Trik Survival |
| :---: | :---: |
| ![Jurnal](./fixed-journal.png) | ![Tips](./fixed-tips.png) |

---

## 🚀 Cara Menjalankan Secara Lokal

Aplikasi ini dibangun menggunakan teknologi client-side murni tanpa database eksternal sehingga sangat ringan dan cepat:

1. **Unduh repositori ini** ke komputer Anda.
2. **Buka file `index.html`** langsung menggunakan browser apa pun (double-click).
3. *Atau*, jika ingin menjalankan menggunakan server lokal ringan (opsional):
   ```bash
   # Menggunakan Python
   python -m http.server 8000
   ```
   Lalu buka alamat `http://localhost:8000` pada browser Anda.

---

## 🧠 Arsitektur Kode & Clean Code

Logika inti aplikasi ini terdokumentasi secara terperinci di berkas **[otakku.md](./otakku.md)**. Kode ditulis mengikuti prinsip **SOLID**, memisahkan tanggung jawab data, state, logika perhitungan, serta DOM rendering secara modular (Separation of Concerns) agar kode mudah dibaca, dimodifikasi, dan dikembangkan di masa mendatang.

---

*Dibuat dengan penuh empati dan solidaritas anak kos. Selamat bertahan hidup!* 🍜🇮🇩

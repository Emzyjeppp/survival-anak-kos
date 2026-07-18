# Arsitektur & Logika Bisnis (Clean Code): `otakku.md`

Dokumen ini menjelaskan struktur arsitektur, aliran data, dan logika berpikir (the "brain") di balik implementasi kode pada aplikasi **Survival Anak Kos**. Kode ditulis dengan prinsip **Clean Code**, **SOLID**, **DRY (Don't Repeat Yourself)**, dan **KISS (Keep It Simple, Stupid)** untuk menjaga keterbacaan serta skalabilitas sistem.

---

## 1. Konseptual Arsitektur (Separation of Concerns)

Kode di dalam [app.js](file:///C:/Users/jefry/.gemini/antigravity/scratch/anak-kos-survival/app.js) dirancang dengan memisahkan empat tanggung jawab utama secara jelas:

1. **Konfigurasi & Data Statis (Data Layer):** Menyimpan data konstan seperti pengali biaya kota (`CITY_MULTIPLIERS`) dan daftar tips bertahan hidup (`TIPS_POOL`). Layer ini terpisah dari logika pemrosesan.
2. **State Management (State Layer):** Satu-satunya sumber kebenaran data riil aplikasi (`appState`) yang menampung uang, durasi hari, kepemilikan magic com, kepemilikan stok, kota saat ini, dan jurnal harian.
3. **Logika Bisnis (Core Business Logic):** Fungsi perhitungan dinamis (`recalculate()`) yang memproses input mentah untuk menghasilkan status survival, rekomendasi belanja, sisa anggaran lauk, dan menu makanan.
4. **DOM & Event Binding (Presentation/UI Layer):** Mengikat interaksi pengguna ke event listener untuk memicu kalkulasi ulang dan memperbarui antarmuka pengguna secara dinamis.

---

## 2. Struktur Data & State

Aplikasi mempertahankan state tunggal dalam memori dan menyinkronkannya ke `localStorage` untuk persistensi data:

```javascript
let appState = {
    money: 133000,
    days: 10,
    hasRiceCooker: true,
    hasStock: false,
    city: "yogyakarta",
    journal: [] // Array of { day: Number, spent: Number, isChecked: Boolean, result: String }
};
```

- **Jurnal Kelangsungan Hidup (`journal`):** Menyimpan data progres per hari secara dinamis. Jika pengguna mengubah total hari bertahan hidup di UI, array ini akan diubah ukurannya secara aman tanpa menghapus data hari yang sudah tersimpan sebelumnya.

---

## 3. Penerapan Prinsip SOLID & Clean Code

### A. Single Responsibility Principle (SRP)
Setiap fungsi di dalam [app.js](file:///C:/Users/jefry/.gemini/antigravity/scratch/anak-kos-survival/app.js) hanya melakukan satu tugas spesifik:

*   **`loadStateFromStorage()`**: Hanya bertanggung jawab mengambil dan mensinkronisasikan data dari penyimpanan browser (`localStorage`) saat aplikasi pertama kali dibuka.
*   **`saveStateToStorage()`**: Hanya bertanggung jawab mengompres state ke format JSON dan menyimpannya ke `localStorage`.
*   **`recalculate()`**: Menjadi orkestrator utama perhitungan matematika anggaran dan menentukan status survival.
*   **`syncJournalState()`**: Sinkronisasi log hari di memori dengan elemen kartu visual yang dirender ke DOM.
*   **`toggleDayLog()`**: Logika perubahan status checklist (checked/unchecked) untuk hari tertentu.
*   **`calculateJournalStatistics()`**: Mengagregasi pengeluaran riil pengguna dan memperbarui display nominal sisa uang di panel jurnal.
*   **`renderTips()`**: Memfilter tips di `TIPS_POOL` berdasarkan kondisi aktif pengguna (tingkat keparahan budget, ada tidaknya magic com, dan lokasi kota).

### B. Penamaan Deskriptif (Descriptive Naming)
Variabel dan fungsi dinamai dengan jelas yang merepresentasikan kegunaannya tanpa singkatan membingungkan:
- `CITY_MULTIPLIERS` untuk pengali biaya antar kota.
- `remainingLaukSum` untuk menampung total sisa uang yang murni dialokasikan untuk lauk pauk.
- `dailyLaukLimit` batas anggaran lauk harian yang dijadikan tolok ukur sukses/gagal.
- `toggleDayLog()` untuk membalikkan status log harian.

### C. KISS (Keep It Simple, Stupid)
- Logika UI menggunakan Vanilla JavaScript murni tanpa ketergantungan library eksternal (seperti jQuery atau React) untuk performa instan dan ukuran file yang sangat kecil.
- Perhitungan pembagian modal belanja pokok bersifat deterministik dan mudah dipahami, ditulis menggunakan operasi aritmetika dasar berbasis indeks pengali kota.

### D. DRY (Don't Repeat Yourself)
Format mata uang Rupiah dipusatkan pada satu fungsi pembantu (`helper function`):
```javascript
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(number);
}
```
Setiap kali visualisasi uang diperbarui di UI, fungsi ini dipanggil kembali untuk meminimalkan duplikasi logika formatting lokalisasi Indonesia.

---

## 4. Panduan Skalabilitas (Mudah Dikembangkan)

Arsitektur data statis memudahkan pengembang lain memperluas aplikasi ini tanpa menyentuh kode logika bisnis inti:

### Menambahkan Kota Baru:
Cukup tambahkan entri kota baru dan pengali biayanya ke dalam objek `CITY_MULTIPLIERS` di baris paling atas [app.js](file:///C:/Users/jefry/.gemini/antigravity/scratch/anak-kos-survival/app.js):
```javascript
const CITY_MULTIPLIERS = {
    // ... kota lainnya
    surabaya: 1.25 // Indeks biaya hidup baru
};
```
Kemudian tambahkan opsi `<option value="surabaya">Surabaya (Indeks: 1.25)</option>` ke dalam file [index.html](file:///C:/Users/jefry/.gemini/antigravity/scratch/anak-kos-survival/index.html).

### Menambahkan Tips Baru:
Cukup tambahkan objek baru ke dalam array `TIPS_POOL` dengan menentukan kriteria filternya:
```javascript
{
    id: "resep-baru",
    title: "Nasi Liwet Rice Cooker",
    icon: "fa-solid fa-seedling",
    text: "Campurkan beras, bawang merah, cabai iris, daun salam, dan garam di panci rice cooker. Murah dan wangi!",
    modes: ["warning", "critical"], // Tampil pada mode Hemat & Kritis
    magicCom: true // Wajib punya rice cooker
}
```
Aplikasi akan menyaring dan menampilkannya secara otomatis!

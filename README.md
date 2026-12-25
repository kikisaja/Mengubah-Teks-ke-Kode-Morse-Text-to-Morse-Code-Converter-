# 📡 Text to Morse Code (Mengubah Teks ke Kode Morse)

Aplikasi penerjemah teks ke sandi Morse (*Text to Morse Code Converter*) berbasis JavaScript murni yang mengonversi kalimat menjadi titik (`.`) dan garis (`-`) secara instan serta dilengkapi simulator pemutaran suara bip audio menggunakan **Web Audio API**.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Object-Based Dictionary Mapping:**
   Memetakan karakter alfabet dan angka ke dalam bentuk string sandi Morse melalui objek pencarian (*lookup object*).
2. **Web Audio API & Oscillator Nodes:**
   Memanfaatkan antarmuka audio peramban (`AudioContext` dan `OscillatorNode`) untuk menghasilkan gelombang suara frekuensi tinggi murni tanpa memerlukan file eksternal (*mp3/wav*).
3. **Asynchronous Audio Sequencing (`Async/Await` & `Promises`):**
   Mengatur jeda waktu sinkronisasi durasi suara titik, garis, dan jeda antar huruf secara berurutan menggunakan fungsi penundaan waktu asinkron.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Input teks, area output kode Morse, & tombol aksi putar/salin
├── style.css        # Desain Neobrutalism biru-pop, tombol kontrol, & bayangan keras
└── script.js        # Logika kamus Morse, pemetaan string, Web Audio API, & Clipboard API

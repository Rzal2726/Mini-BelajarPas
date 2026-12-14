# 🎓 BelajarPas — Aplikasi Kuis Gaya Belajar Siswa

**BelajarPas** adalah aplikasi web kuis interaktif berbasis **Next.js** dan **Tailwind CSS v4** yang membantu siswa mengenali gaya belajar dominan mereka (**Visual**, **Auditory**, atau **Kinesthetic**) beserta rekomendasi strategi belajar yang paling efektif.

---

## ✨ Fitur Utama

* **Landing Page Interaktif:** Dilengkapi komponen pratinjau soal langsung (*Live Mini Preview*) sebelum siswa masuk ke halaman kuis penuh.
* **Kuis 8 Pertanyaan Kontekstual:** Pertanyaan berbasis skenario keseharian siswa (suasana kelas, teknologi, presentasi, persiapan ujian) dengan indikator progres real-time.
* **Navigasi Soal Fleksibel:** Mendukung perpindahan antar soal (*Kembali* & *Lanjut*) dengan penyimpanan jawaban otomatis.
* **Form Data Siswa & Mode Demo:** Dilengkapi tombol **Isi Data Dummy** untuk mempercepat proses pengujian alur pengisian data sebelum hasil ditampilkan.
* **Analisis & Rekomendasi Gaya Belajar:** Menghitung persentase kecenderungan **Visual**, **Auditory**, dan **Kinesthetic** secara otomatis dan menampilkan tips belajar yang sesuai.
* **Desain Neo-Brutalist Sekolah:** Menggunakan palet warna khusus yang ramah di mata dengan aksen garis tegas dan bayangan offset.

---

## 🎨 Palet Warna

Aplikasi ini menggunakan token warna kustom di `globals.css`:

| Token | Hex | Peran UI |
| :--- | :--- | :--- |
| `--color-quiz-bg` | `#F8F9FA` | Latar belakang utama halaman |
| `--color-quiz-surface` | `#FFFFFF` | Permukaan kartu soal & form |
| `--color-quiz-primary` | `#729EA1` | Tombol utama, progres bar, opsi aktif |
| `--color-quiz-success` | `#B5BD89` | Indikator terjawab, hasil positif, badge aktif |
| `--color-quiz-accent` | `#E4572E` | Tombol selesai, CTA utama, sorotan judul |
| `--color-quiz-ink` | `#1E293B` | Teks utama dan garis tepi kartu |

---

## 🛠️ Teknologi yang Digunakan

* **Framework:** Next.js (App Router)
* **Bahasa:** TypeScript
* **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
* **State Management:** React Hooks (`useState`, `useEffect`)

---

import type { Metadata } from "next";
import Link from "next/link";
import { Demo } from "./components/demo/Demo";
import { LandingDemoCard } from "./components/demo/LandingCard";
import { ChatBubbleLeftEllipsis } from "@deemlol/next-icons";
export const metadata: Metadata = {
  title: "BelajarPas - Temukan Gaya Belajar Terbaikmu",
  description:
    "Kuis interaktif singkat untuk mengenali gaya belajar Visual, Auditory, atau Kinesthetic beserta tips belajar yang efektif.",
};

const STEPS = [
  {
    number: "01",
    title: "Jawab Pertanyaan",
    desc: "Pilih kebiasaan yang paling sesuai dengan keseharian belajarmu dalam waktu kurang dari 2 menit.",
    bg: "bg-quiz-primary/15",
  },
  {
    number: "02",
    title: "Lihat Analisis Tipe",
    desc: "Sistem menghitung kecenderungan Visual, Auditory, dan Kinesthetic kamu secara otomatis.",
    bg: "bg-quiz-success/25",
  },
  {
    number: "03",
    title: "Terapkan Strategi",
    desc: "Dapatkan rekomendasi metode mencatat dan menghafal yang paling pas untuk ujian.",
    bg: "bg-quiz-accent/15",
  },
];

const PAINS = [
  {
    icon: "😴",
    number: "01",
    title: "Metode Belajar Tidak Cocok",
    desc: "Mencatat panjang lebar atau menonton video berjam-jam justru bikin mengantuk karena tidak sesuai dengan cara otakmu menyerap informasi.",
    bg: "bg-quiz-primary/15",
  },
  {
    icon: "⏳",
    number: "02",
    title: "Belajar Keras Tapi Tidak Efektif",
    desc: "Waktu belajar terbuang percuma di sekolah maupun kampus karena memakai cara yang sama untuk semua mata pelajaran.",
    bg: "bg-quiz-success/25",
  },
  {
    icon: "🤯",
    number: "03",
    title: "Bingung Harus Mulai dari Mana saat Ujian",
    desc: "Panik mengejar materi tanpa strategi belajar yang sesuai dengan kekuatan dirimu sendiri.",
    bg: "bg-quiz-accent/15",
  },
];

const SOLUTIONS = [
  {
    number: "01",
    title: "Identifikasi Gaya Belajar Akurat",
    desc: "Mengetahui kecenderungan belajarmu (seperti Visual, Auditori, Read/Write, atau Kinestetik) tanpa tes psikologi yang rumit.",
    bg: "bg-quiz-primary/15",
  },
  {
    number: "02",
    title: "Tips Praktis Siap Pakai",
    desc: "Mendapatkan panduan teknik belajar konkret yang langsung bisa diterapkan untuk tugas sekolah, kuliah, maupun persiapan ujian.",
    bg: "bg-quiz-success/25",
  },
  {
    number: "03",
    title: "Materi Lebih Cepat Dipahami",
    desc: "Menyerap pelajaran dalam waktu lebih singkat karena metode belajar selaras dengan kebiasaan alami dirimu.",
    bg: "bg-quiz-accent/15",
  },
  {
    number: "04",
    title: "Cocok untuk Siswa & Mahasiswa",
    desc: "Dirancang ringan, cepat, dan relevan dengan kebutuhan belajar sehari-hari di kelas maupun kampus.",
    bg: "bg-quiz-secondary/15",
  },
];
const learningStyles = [
  {
    label: "Visual",
    desc: "Belajar lewat gambar & diagram",
    color: "bg-[#729EA1] border-slate-700",
    icon: "👁️",
  },
  {
    label: "Auditory",
    desc: "Belajar lewat suara & diskusi",
    color: "bg-[#B5BD89] border-slate-700",
    icon: "🎧",
  },
  {
    label: "Kinesthetic",
    desc: "Belajar lewat praktik langsung",
    color: "bg-[#E4572E] border-slate-700",
    icon: "✋",
  },
];
export default function IndexPage() {
  return (
    <main className="min-h-screen bg-quiz-bg text-quiz-ink pb-16 px-4 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)]">
      {/* Hero Section with Interactive Demo Card */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 flex flex-col items-center justify-center text-center text-white ">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-800 leading-tight">
            Berhenti Memaksakan Cara Belajar Orang Lain. Temukan Gaya Belajar
            yang Paling{" "}
            <span className="text-quiz-accent underline decoration-wavy decoration-quiz-primary underline-offset-4">
              Pas
            </span>{" "}
            Buatmu.
          </h1>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Jawab sekitar 8 pertanyaan singkat untuk mengetahui tipe gaya
            belajarmu yang sebenarnya, lengkap dengan tips belajar praktis
            khusus untuk siswa dan mahasiswa.
          </p>
        </div>
        <Link
          href="/demo"
          className="min-h-[48px] inline-flex items-center gap-2 rounded-xl bg-quiz-accent hover:bg-[#c94722] px-7 py-3.5 text-base font-extrabold text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
        >
          Coba Kuis Sekarang →
        </Link>
        <p className="mt-4 text-slate-500 text-base sm:text-sm leading-relaxed">
          Hanya ±2 menit • Langsung dapat tips belajar personal.
        </p>
        {/* Your Existing Demo Card */}
        {/* <LandingDemoCard /> */}
      </section>

      {/* Learning Style Preview Pills */}
      <section className="mx-auto max-w-6xl px-4 py-4">
        <div className="max-w-6xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-snug text-center">
            Gaya Belajar Utama yang Akan Kamu Temukan di Kuis Ini
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {learningStyles.map((style) => (
            <div
              key={style.label}
              className={`text-white flex flex-col items-center text-center p-3 rounded-xl border transition-transform duration-200 hover:-translate-y-1 ${style.color} shadow-[4px_4px_0px_0px_rgba(51,65,85,1)]`}
            >
              <span className="text-2xl mb-1">{style.icon}</span>
              <span className="font-bold text-sm">{style.label}</span>
              <span className="text-[11px] opacity-85 mt-0.5 leading-tight">
                {style.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 1. Pain Section: Compact Empathy Banner + Stacked Rows */}
      <section className="mx-auto max-w-6xl px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-3xl border-2 border-slate-700 bg-quiz-accent/10 p-6 sm:p-8 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)]">
          <div className="max-w-2xl mb-6">
            <span className="inline-block rounded-full border border-quiz-accent bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-quiz-accent mb-2">
              Pernah Mengalami Ini?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-snug">
              Sudah Rajin Belajar, Tapi Materi Susah Masuk dan Cepat Lupa?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {PAINS.map((pain, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border-2 border-slate-700 bg-white p-4 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)] transition-transform hover:-translate-y-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-slate-700 bg-quiz-bg text-xl">
                  {pain.icon}
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-800">
                    {pain.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {pain.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Solution Section: Asymmetric 2-Column Split */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Featured Intro */}
          <div className="md:col-span-5 text-left">
            <span className="inline-block rounded-full border-2 border-slate-700 bg-quiz-success px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
              Solusi BelajarPas
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight mb-3">
              Pahami Cara Otakmu Bekerja, Buat Belajar Jadi Lebih Ringan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Bukan soal seberapa lama kamu duduk di depan buku, tapi seberapa
              tepat metode yang kamu pakai.
            </p>
          </div>

          {/* Right Stacked Solution Highlights */}
          <div className="md:col-span-7 grid md:grid-cols-2 sm:grid-cols-1 gap-4">
            {SOLUTIONS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-slate-700 bg-white p-6 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)] transition-transform hover:-translate-y-1"
              >
                {/* <span className="inline-block rounded-lg bg-quiz-primary/15 px-2.5 py-1 text-xs font-extrabold text-[#496e71] mb-2">
                  {item.badge}
                </span> */}
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works Section: 3-Column Step Cards */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
            Cara Kerja <span className="text-quiz-primary">BelajarPas</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Tiga langkah sederhana untuk mengenali potensi belajarmu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border-2 border-slate-700 bg-white p-6 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)] transition-transform hover:-translate-y-1"
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-700 font-extrabold text-sm text-slate-800 mb-4 ${step.bg}`}
              >
                {step.number}
              </span>
              <h3 className="text-lg font-extrabold text-slate-800 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <figure className="flex flex-col items-center justify-center relative overflow-hidden rounded-2xl border-2 border-slate-700 bg-white p-6 sm:p-10 shadow-[5px_5px_0px_0px_rgba(51,65,85,1)]">
          <ChatBubbleLeftEllipsis className="w-12 h-12" />

          {/* Quote Text */}
          <blockquote className="text-center text-lg sm:text-2xl font-extrabold tracking-tight text-slate-800 leading-relaxed mb-6">
            “Baru sadar ternyata aku tipe{" "}
            <span className="text-quiz-accent underline decoration-wavy decoration-quiz-primary underline-offset-4">
              auditori
            </span>{" "}
            - begitu ganti cara belajar dengan rekam ringkasan suara sendiri,
            materi kuliah jauh lebih gampang nempel!”
          </blockquote>

          {/* Author Footer */}
          <figcaption className="flex items-center gap-3.5 pt-5 border-t-2 border-slate-100">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-slate-700 bg-quiz-accent text-sm font-extrabold text-white shadow-[2px_2px_0px_0px_rgba(51,65,85,1)]">
              RZ
            </div>
            <div className="text-left">
              <div className="text-sm sm:text-base font-extrabold text-slate-800 leading-tight">
                Rizal
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-500">
                Mahasiswa Sistem Informasi
              </div>
            </div>
          </figcaption>
        </figure>
      </section>

      {/* Bottom Call-To-Action Banner */}
      <section className="mx-auto max-w-6xl px-4 mt-8">
        <div className="relative overflow-hidden rounded-2xl border-2 border-slate-700 bg-quiz-primary p-8 sm:p-10 text-center text-white shadow-[5px_5px_0px_0px_rgba(51,65,85,1)]">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Siap Mengetahui Gaya Belajarmu?
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Hanya butuh 8 pertanyaan singkat untuk mendapatkan panduan belajar
            yang disesuaikan dengan kepribadianmu.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 rounded-xl bg-quiz-accent hover:bg-[#c94722] px-7 py-3.5 text-base font-extrabold text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            Coba Kuis Sekarang →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-4 mt-14 text-center text-xs font-semibold text-slate-500">
        © {new Date().getFullYear()} BelajarPas
      </footer>
    </main>
  );
}

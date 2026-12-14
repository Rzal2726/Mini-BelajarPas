import type { Metadata } from "next";
import Link from "next/link";
import { Demo } from "./components/demo/Demo";
import { LandingDemoCard } from "./components/demo/LandingCard";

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

export default function IndexPage() {
  return (
    <main className="min-h-screen bg-quiz-bg text-quiz-ink pb-16">
      {/* Hero Section with Interactive Demo Card */}
      <section className="mx-auto max-w-4xl px-4 pt-8 pb-12">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-800 leading-tight">
            Belajar Lebih Efektif dengan Cara yang{" "}
            <span className="text-quiz-accent underline decoration-wavy decoration-quiz-primary underline-offset-4">
              Pas
            </span>
          </h1>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Setiap siswa menyerap pelajaran dengan cara berbeda. Kenali gaya
            belajarmu sekarang dan berhenti membuang waktu dengan metode yang
            kurang cocok.
          </p>
        </div>

        {/* Your Existing Demo Card */}
        <LandingDemoCard />
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-4xl px-4 py-10">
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

      {/* Bottom Call-To-Action Banner */}
      <section className="mx-auto max-w-4xl px-4 mt-8">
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
            className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-800 bg-quiz-accent hover:bg-[#c94722] px-7 py-3.5 text-base font-extrabold text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            Coba Demo Kuis Sekarang →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-4xl px-4 mt-14 text-center text-xs font-semibold text-slate-500">
        © {new Date().getFullYear()} BelajarPas - Platform Kuis Gaya Belajar
        Siswa
      </footer>
    </main>
  );
}

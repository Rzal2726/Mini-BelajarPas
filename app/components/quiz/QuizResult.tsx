"use client";

import { useRouter } from "next/navigation";
interface QuizResultProps {
  result: {
    name: string;
    icon: string;
    badgeClass: string;
    tip: string;
  };
  counts: number[];
  handleRestart: () => void;
  totalQuestions: number;
}
const STYLE_DETAILS = [
  {
    name: "Visual",
    icon: "👁️",
    badgeClass: "bg-quiz-primary text-slate-50",
    tip: "Gunakan mind map, stabilo warna-warni, grafik, dan video pembelajaran untuk menyerap materi lebih cepat.",
  },
  {
    name: "Auditory",
    icon: "🎧",
    badgeClass: "bg-quiz-success text-slate-50",
    tip: "Cobalah belajar lewat diskusi kelompok, mendengarkan rekaman penjelasan, atau membaca catatan dengan suara lantang.",
  },
  {
    name: "Kinesthetic",
    icon: "✋",
    badgeClass: "bg-quiz-accent text-slate-50",
    tip: "Perbanyak latihan soal, eksperimen langsung, simulasi, dan selingi sesi belajar dengan gerakan ringan.",
  },
];
export const QuizResult = ({
  result,
  counts,
  handleRestart,
  totalQuestions,
}: QuizResultProps) => {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center p-4 w-full">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-quiz-surface p-6 sm:p-6 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] border-2 border-slate-700 text-center">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-quiz-primary via-quiz-success to-quiz-accent" />

        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold mb-4 bg-quiz-accent text-slate-50`}
        >
          <span>{result.icon}</span> Hasil Gaya Belajar Kamu
        </span>

        <h1 className="text-3xl font-extrabold text-quiz-ink mb-3">
          Tipe {result.name}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
          <span className="font-bold">Tips:</span> {result.tip}
        </p>

        {/* Breakdown bars */}
        <div className="space-y-3 text-left bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
          {STYLE_DETAILS.map((style, idx) => {
            const pct = Math.round((counts[idx] / totalQuestions) * 100);
            return (
              <div key={style.name}>
                <div className="flex justify-between text-xs font-semibold text-quiz-ink mb-1">
                  <span>
                    {style.icon} {style.name}
                  </span>
                  <span>
                    {counts[idx]}/{totalQuestions} ({pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-quiz-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleRestart}
            className="flex-1 rounded-xl bg-white px-5 py-3 font-bold text-quiz-ink hover:bg-slate-50 transition cursor-pointer shadow-[6px_6px_0px_0px_rgba(51,65,85,1)]"
          >
            Ulangi Kuis
          </button>
          <button
            onClick={() => router.push("/")}
            className="flex-1 rounded-xl bg-quiz-primary hover:bg-quiz-primary-dark px-5 py-3 font-bold text-white shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] transition cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

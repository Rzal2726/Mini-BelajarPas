"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface LandingDemoCardProps {
  targetHref?: string; // e.g. "/demo" or "/quiz"
}

const SAMPLE_CHOICES = [
  {
    label: "Melihat diagram & warna",
    style: "Visual",
    icon: "👁️",
    badge: "bg-quiz-primary/20 text-[#496e71] border-quiz-primary",
  },
  {
    label: "Mendengar penjelasan",
    style: "Auditory",
    icon: "🎧",
    badge: "bg-quiz-success/35 text-[#4c522f] border-quiz-success",
  },
  {
    label: "Langsung praktik coba",
    style: "Kinesthetic",
    icon: "✋",
    badge: "bg-quiz-accent/20 text-[#b53b17] border-quiz-accent",
  },
];

export const LandingDemoCard = ({
  targetHref = "/demo",
}: LandingDemoCardProps) => {
  const router = useRouter();
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoToDemo = () => {
    setIsRedirecting(true);
    router.push(targetHref);
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative overflow-hidden rounded-2xl border-2 border-slate-700 bg-white p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)]">
        {/* Top Browser / Window Bar */}
        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-quiz-accent border border-slate-700" />
            <span className="h-3 w-3 rounded-full bg-quiz-success border border-slate-700" />
            <span className="h-3 w-3 rounded-full bg-quiz-primary border border-slate-700" />
            <span className="ml-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Pratinjau Interaktif
            </span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            Contoh Soal
          </span>
        </div>

        {/* Sample Question */}
        <div className="mb-5 text-left">
          <p className="text-xs font-extrabold uppercase tracking-wider text-quiz-primary mb-1">
            Coba Klik Salah Satu Jawaban:
          </p>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-800">
            “Saat mempelajari materi baru, cara mana yang paling cepat bikin
            kamu paham?”
          </h3>
        </div>

        {/* Interactive Mini Options */}
        <div className="flex flex-col gap-3 mb-6">
          {SAMPLE_CHOICES.map((item, idx) => {
            const isPicked = pickedIndex === idx;
            return (
              <button
                key={item.style}
                type="button"
                onClick={() => setPickedIndex(idx)}
                className={`flex flex-col items-start text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                  isPicked
                    ? "border-slate-800 bg-quiz-primary text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] -translate-y-0.5"
                    : "border-slate-700 bg-slate-50 hover:bg-white text-slate-800 hover:-translate-y-0.5"
                }`}
              >
                <span className="text-xs sm:text-sm font-bold leading-snug">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Feedback + Redirect CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl bg-quiz-bg border-2 border-slate-200 p-4">
          <div className="text-center sm:text-left">
            {pickedIndex !== null ? (
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                Wah, kamu cenderung tipe{" "}
                <span className="font-extrabold text-quiz-accent">
                  {SAMPLE_CHOICES[pickedIndex].style}
                </span>
                ! Lanjut ke demo lengkap untuk skor akuratnya.
              </p>
            ) : (
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                Penasaran dengan hasil lengkap dan tips belajarmu?
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleGoToDemo}
            disabled={isRedirecting}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-800 bg-quiz-accent hover:bg-[#c94722] px-5 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-70 cursor-pointer"
          >
            <span>{isRedirecting ? "Membuka Demo..." : "Buka Demo Kuis"}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

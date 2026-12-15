"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const Demo = () => {
  const router = useRouter();
  const [isStarting, setIsStarting] = useState(false);

  const learningStyles = [
    {
      label: "Visual",
      desc: "Belajar lewat gambar & diagram",
      color: "bg-[#729EA1]/15 text-[#496e71] border-[#729EA1]/30",
      icon: "👁️",
    },
    {
      label: "Auditory",
      desc: "Belajar lewat suara & diskusi",
      color: "bg-[#B5BD89]/25 text-[#565c37] border-[#B5BD89]/50",
      icon: "🎧",
    },
    {
      label: "Kinesthetic",
      desc: "Belajar lewat praktik langsung",
      color: "bg-[#E4572E]/15 text-[#b53b17] border-[#E4572E]/30",
      icon: "✋",
    },
  ];

  const handleStart = () => {
    setIsStarting(true);
    router.push("/quiz");
  };

  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white p-8 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] border-2 border-slate-700 transition-all duration-300">
        {/* Decorative top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#729EA1] via-[#B5BD89] to-[#E4572E]" />

        {/* Quiz metadata badges */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            ⏱️ ~2 Menit
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#729EA1]/15 px-3 py-1 text-xs font-semibold text-[#496e71]">
            📝 8 Pertanyaan
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mb-3">
            Temukan <span className="text-[#E4572E]">Gaya Belajar</span>{" "}
            Terbaikmu
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Setiap orang punya cara unik dalam menyerap informasi. Ikuti kuis
            singkat ini untuk mengetahui metode belajar yang paling efektif
            untukmu!
          </p>
        </div>

        {/* 3 Learning Style Preview Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {learningStyles.map((style) => (
            <div
              key={style.label}
              className={`flex flex-col items-center text-center p-3 rounded-xl border transition-transform duration-200 hover:-translate-y-1 ${style.color}`}
            >
              <span className="text-2xl mb-1">{style.icon}</span>
              <span className="font-bold text-sm">{style.label}</span>
              <span className="text-[11px] opacity-85 mt-0.5 leading-tight">
                {style.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive CTA Button */}
        <button
          onClick={handleStart}
          disabled={isStarting}
          className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-[#729EA1] px-6 py-3.5 text-base font-bold text-white shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] transition-all duration-200 hover:bg-[#5A8487] hover:shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] active:scale-[0.98] disabled:opacity-70 cursor-pointer"
        >
          <span>{isStarting ? "Memuat Kuis..." : "Mulai Kuis"}</span>
        </button>
      </div>
    </div>
  );
};

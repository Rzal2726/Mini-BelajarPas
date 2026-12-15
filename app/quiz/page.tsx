"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Quiz } from "../components/quiz/Quiz";
import { QuizResult } from "../components/quiz/QuizResult";
import { SubmitInfo } from "../components/quiz/SubmitInfo";

const QUESTIONS = [
  {
    question:
      "Saat guru menjelaskan konsep baru di kelas, apa yang paling membuat Anda cepat paham?",
    options: [
      "Melihat bagan, ilustrasi, atau tulisan berwarna di papan tulis",
      "Mendengarkan alur cerita dan penekanan suara guru saat menerangkan",
      "Mencoba mengerjakan contoh soal atau eksperimennya secara langsung",
    ],
  },
  {
    question:
      "Ketika membeli aplikasi atau perangkat elektronik baru, bagaimana cara Anda mengenali fitur-fiturnya?",
    options: [
      "Mengamati ikon, tata letak menu, dan tampilan antarmukanya",
      "Menonton ulasan singkat yang menjelaskan fungsi tiap fitur secara lisan",
      "Langsung menekan tombol-tombolnya dan mencoba satu per satu",
    ],
  },
  {
    question:
      "Setelah bertemu orang baru, hal apa dari dirinya yang paling lama Anda ingat?",
    options: [
      "Wajah, gaya berpakaian, atau ekspresi wajahnya",
      "Nada suara, cara bicara, atau topik yang diobrolkan",
      "Sikap tubuh, jabat tangan, atau aktivitas yang dilakukan bersama",
    ],
  },
  {
    question:
      "Jika harus mempresentasikan tugas kelompok di depan kelas, bagian mana yang paling Anda siapkan?",
    options: [
      "Mendesain tampilan slide yang rapi, menarik, dan penuh grafik",
      "Melatih intonasi bicara, alur penyampaian, dan sesi tanya jawab",
      "Menyiapkan alat peraga, demonstrasi, atau bahasa tubuh yang aktif",
    ],
  },
  {
    question:
      "Saat membaca cerita fiksi atau buku sejarah, bagian mana yang paling terasa hidup bagi Anda?",
    options: [
      "Gambaran latar tempat, warna, dan visualisasi adegannya di kepala",
      "Percakapan antar tokoh dan suasana suara yang diceritakan",
      "Ketegangan aksi, gerakan, dan emosi yang ikut dirasakan tubuh",
    ],
  },
  {
    question:
      "Ketika sedang bosan menunggu antrean panjang, kebiasaan apa yang paling sering Anda lakukan?",
    options: [
      "Mengamati sekeliling, membaca poster, atau melihat-lihat gambar di ponsel",
      "Mendengarkan musik, bersenandung, atau mengajak orang di sekitar mengobrol",
      "Mengetuk-ngetukkan jari, menggoyangkan kaki, atau berjalan mondar-mandir",
    ],
  },
  {
    question:
      "Saat mempelajari resep masakan baru, panduan seperti apa yang paling Anda sukai?",
    options: [
      "Foto langkah demi langkah yang menunjukkan perubahan bentuk dan warna masakan",
      "Penjelasan suara yang menyebutkan takaran dan tips memasak secara detail",
      "Langsung masuk dapur dan mengira-ngira takaran sambil mencicipi prosesnya",
    ],
  },
  {
    question:
      "Menjelang ujian sekolah, strategi belajar malam hari mana yang paling ampuh untuk Anda?",
    options: [
      "Menempelkan ringkasan berstabilo dan diagram di dinding meja belajar",
      "Merekam suara sendiri saat merangkum materi lalu mendengarkannya ulang",
      "Mengulang materi sambil berjalan keliling kamar atau menulis ulang poin penting",
    ],
  },
];

const STYLE_DETAILS = [
  {
    name: "Visual",
    icon: "👁️",
    badgeClass: "bg-quiz-primary/15 text-[#496e71] border-quiz-primary/30",
    tip: "Gunakan mind map, stabilo warna-warni, grafik, dan video pembelajaran untuk menyerap materi lebih cepat.",
  },
  {
    name: "Auditory",
    icon: "🎧",
    badgeClass: "bg-quiz-success/30 text-[#4c522f] border-quiz-success/60",
    tip: "Cobalah belajar lewat diskusi kelompok, mendengarkan rekaman penjelasan, atau membaca catatan dengan suara lantang.",
  },
  {
    name: "Kinesthetic",
    icon: "✋",
    badgeClass: "bg-quiz-accent/15 text-[#b53b17] border-quiz-accent/30",
    tip: "Perbanyak latihan soal, eksperimen langsung, simulasi, dan selingi sesi belajar dengan gerakan ringan.",
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<
    Record<number, string>
  >({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isInfoComplete, setIsInfoComplete] = useState<boolean>(false);

  const totalQuestions = QUESTIONS.length;
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const currentAnswer = selectedOptions[currentQuestionIndex] || "";
  const answeredCount = Object.values(selectedOptions).filter(Boolean).length;
  const progressPercent = Math.round(
    ((currentQuestionIndex + 1) / totalQuestions) * 100,
  );

  // Calculate dominant learning style (Option 0 = Visual, 1 = Auditory, 2 = Kinesthetic)
  const getResult = () => {
    const counts = [0, 0, 0];
    QUESTIONS.forEach((q, idx) => {
      const chosen = selectedOptions[idx];
      const optionIdx = q.options.indexOf(chosen);
      if (optionIdx !== -1) counts[optionIdx]++;
    });
    const maxIndex = counts.indexOf(Math.max(...counts));
    return { result: STYLE_DETAILS[maxIndex], counts };
  };

  const handleRestart = () => {
    setSelectedOptions({});
    setCurrentQuestionIndex(0);
    setIsSubmitted(false);
  };

  if (isSubmitted && !isInfoComplete) {
    return <SubmitInfo onSubmit={() => setIsInfoComplete(true)} />;
  }

  if (isSubmitted && isInfoComplete) {
    const { result, counts } = getResult();
    return (
      <QuizResult
        result={result}
        counts={counts}
        handleRestart={handleRestart}
        totalQuestions={totalQuestions}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-quiz-surface p-4 sm:p-8 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] border-2 border-slate-700">
        {/* Top gradient bar matching Demo page */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-quiz-primary via-quiz-success to-quiz-accent" />

        {/* Progress Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 mb-2">
            <span>
              Pertanyaan{" "}
              <span className="text-quiz-ink font-bold">
                {currentQuestionIndex + 1}
              </span>{" "}
              dari {totalQuestions}
            </span>
            <span className="text-quiz-primary font-bold">
              {answeredCount}/{totalQuestions} Terjawab
            </span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-quiz-primary h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question & Options Card */}
        <Quiz
          index={currentQuestionIndex}
          question={QUESTIONS[currentQuestionIndex].question}
          options={QUESTIONS[currentQuestionIndex].options}
          selectedOption={selectedOptions[currentQuestionIndex]}
          onSelectOption={(option) => {
            if (selectedOptions[currentQuestionIndex] === option) {
              setSelectedOptions((prev) => ({
                ...prev,
                [currentQuestionIndex]: "",
              }));
            } else {
              setSelectedOptions((prev) => ({
                ...prev,
                [currentQuestionIndex]: option,
              }));
            }
          }}
        />

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-3 mt-8 pt-4 border-t border-slate-100">
          <button
            disabled={isFirstQuestion}
            onClick={() =>
              setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))
            }
            className="shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] flex-1 rounded-xl border-2 border-slate-200 bg-white py-3 px-4 font-bold text-quiz-ink transition-all hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Kembali
          </button>

          <button
            disabled={!currentAnswer}
            onClick={() => {
              if (isLastQuestion) {
                setIsSubmitted(true);
              } else {
                setCurrentQuestionIndex(
                  Math.min(totalQuestions - 1, currentQuestionIndex + 1),
                );
              }
            }}
            className={`flex-1 rounded-xl py-3 px-4 font-bold text-white shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
              isLastQuestion
                ? "bg-quiz-accent hover:bg-[#c94722]"
                : "bg-quiz-primary hover:bg-quiz-primary-dark"
            }`}
          >
            {isLastQuestion ? "Selesai" : "Lanjut"}
          </button>
        </div>
      </div>
    </div>
  );
}

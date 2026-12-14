"use client";

import { useState } from "react";

export interface UserSubmission {
  name: string;
  email: string;
  phone: string;
}

interface SubmitInfoProps {
  onSubmit: (data: UserSubmission) => void;
}

const DUMMY_PROFILES: UserSubmission[] = [
  {
    name: "John Doe",
    email: "john.doe@sekolah.sch.id",
    phone: "081234567890",
  },
  {
    name: "Siti Rahmawati",
    email: "siti.rahma@siswa.id",
    phone: "085712349876",
  },
  {
    name: "Dimas Pratama",
    email: "dimas.pratama@gmail.com",
    phone: "082198765432",
  },
];

export const SubmitInfo = ({ onSubmit }: SubmitInfoProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dummyIndex, setDummyIndex] = useState(0);

  const handleFillDummy = () => {
    const sample = DUMMY_PROFILES[dummyIndex % DUMMY_PROFILES.length];
    setName(sample.name);
    setEmail(sample.email);
    setPhone(sample.phone);
    setDummyIndex((prev) => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSubmit({ name, email, phone });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-quiz-bg w-full">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-quiz-surface p-6 sm:p-8 shadow-xl border-2 border-slate-700">
        {/* Top Palette Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-quiz-primary via-quiz-success to-quiz-accent" />

        {/* Header */}
        <div className="text-center mb-6 pt-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-quiz-primary/40 bg-quiz-primary/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#496e71] mb-3">
            🎉 Kuis Selesai
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-quiz-ink">
            Lihat Hasil Gaya Belajarmu
          </h1>
          <p className="text-slate-600 text-sm mt-1.5">
            Isi data singkat di bawah ini untuk menampilkan analisis gaya
            belajar lengkapmu.
          </p>
        </div>

        {/* Dummy Data Quick-Fill Banner */}
        {/* <div className="flex items-center justify-between gap-2 rounded-xl bg-quiz-success/20 border border-quiz-success/60 px-4 py-2.5 mb-5">
          <span className="text-xs font-semibold text-[#4c522f]">
            Mode Demo / Testing
          </span>
          <button
            type="button"
            onClick={handleFillDummy}
            className="rounded-lg bg-white hover:bg-slate-50 border border-slate-700 px-3 py-1 text-xs font-extrabold text-slate-800 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] active:translate-x-0.5 active:translate-y-0.5 transition cursor-pointer"
          >
            ✨ Isi Data Dummy
          </button>
        </div> */}

        {/* Submission Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-700 bg-white px-4 py-3 text-sm font-medium text-quiz-ink placeholder:text-slate-400 focus:border-quiz-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-700 bg-white px-4 py-3 text-sm font-medium text-quiz-ink placeholder:text-slate-400 focus:border-quiz-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
              Nomor Telepon / WhatsApp
            </label>
            <input
              type="tel"
              placeholder="0812xxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-700 bg-white px-4 py-3 text-sm font-medium text-quiz-ink placeholder:text-slate-400 focus:border-quiz-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-quiz-accent hover:bg-[#c94722] border-2 border-slate-800 py-3.5 px-6 text-base font-extrabold text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
          >
            Tampilkan Hasil Kuis →
          </button>
        </form>
      </div>
    </div>
  );
};

"use client";

interface QuizProps {
  question: string;
  options: string[];
  index: number;
  onSelectOption: (option: string) => void;
  selectedOption?: string;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export const Quiz = ({
  question,
  options,
  index,
  onSelectOption,
  selectedOption,
}: QuizProps) => {
  return (
    <div className="relative flex flex-col gap-5 md:p-5 sm:p-6 bg-white overflow-hidden md:min-w-[420px]">
      {/* Question Header */}
      <div className="pt-1">
        <div className="flex items-center justify-between mb-2">
          {selectedOption && (
            <span className="text-xs font-bold text-[#565c37] bg-[#B5BD89]/30 px-2.5 py-1 rounded-full">
              ✓ Terjawab
            </span>
          )}
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-snug">
          {question}
        </h2>
      </div>

      <hr className="border-slate-200" />

      {/* Options List */}
      <div className="flex flex-col gap-3.5">
        {options.map((option, i) => {
          const isSelected = selectedOption === option;
          return (
            <button
              key={i}
              type="button"
              onClick={() => onSelectOption(option)}
              className={`group flex items-center justify-between gap-3 w-full text-left font-bold py-3.5 px-4 rounded-xl border-2 transition-all duration-150 cursor-pointer active:scale-[0.99] ${
                isSelected
                  ? "bg-quiz-primary border-slate-800 text-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] -translate-x-0.5 -translate-y-0.5"
                  : "bg-white hover:bg-slate-50 border-slate-700 text-slate-700 hover:shadow-[3px_3px_0px_0px_rgba(114,158,161,0.6)] hover:-translate-x-0.5 hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className="text-sm sm:text-base leading-snug">
                  {option}
                </span>
              </div>

              {/* Radio / Check Indicator */}
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold transition-all ${
                  isSelected
                    ? "bg-[#B5BD89] border-slate-800 text-slate-900"
                    : "border-slate-400 bg-transparent group-hover:border-slate-700"
                }`}
              >
                {isSelected ? "✓" : ""}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

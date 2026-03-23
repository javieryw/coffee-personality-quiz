"use client";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="max-w-lg">
        <p className="text-xs font-medium tracking-[3px] uppercase text-[#555] mb-6">
          Coffee Personality Quiz
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-4">
          WHAT&apos;S YOUR
          <br />
          <span className="bg-gradient-to-r from-[#ff6b35] to-[#f7c948] bg-clip-text text-transparent">
            COFFEE
          </span>{" "}
          PERSONALITY?
        </h1>
        <p className="text-[#666] text-lg mb-10">
          Answer 7 quirky questions. Discover your perfect brew.
        </p>
        <button
          onClick={onStart}
          className="bg-gradient-to-r from-[#ff6b35] to-[#f7c948] text-black font-bold text-lg px-10 py-4 rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

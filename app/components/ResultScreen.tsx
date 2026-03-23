"use client";

import { useEffect } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { Personality } from "../quizData";

interface ResultScreenProps {
  personality: Personality;
  onRestart: () => void;
}

export default function ResultScreen({ personality, onRestart }: ResultScreenProps) {
  useEffect(() => {
    // Fire confetti burst from both sides
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
      colors: ["#ff6b35", "#f7c948", "#ffffff"],
    });
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.8, y: 0.6 },
      colors: ["#ff6b35", "#f7c948", "#ffffff"],
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="w-full max-w-md">
        <p className="text-xs font-medium tracking-[3px] uppercase text-[#555] mb-6">
          Your Result
        </p>

        {/* Personality image */}
        <div className="relative w-48 h-48 mx-auto mb-8 rounded-2xl overflow-hidden border border-[#333]">
          <Image
            src={personality.image}
            alt={personality.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Personality name */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
          You&apos;re a
          <br />
          <span className="bg-gradient-to-r from-[#ff6b35] to-[#f7c948] bg-clip-text text-transparent">
            {personality.name}
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-[#888] text-lg italic mb-8">
          &ldquo;{personality.tagline}&rdquo;
        </p>

        {/* Coffee recommendation */}
        <div className="border border-[#333] rounded-xl bg-[#111] p-6 mb-8">
          <p className="text-[#666] text-sm uppercase tracking-[2px] mb-2">
            Your Perfect Coffee
          </p>
          <p className="text-2xl font-bold text-white">
            {personality.coffee}
          </p>
        </div>

        {/* Restart button */}
        <button
          onClick={onRestart}
          className="border border-[#333] text-[#ccc] font-medium px-8 py-3 rounded-xl hover:border-[#ff6b35] hover:text-white transition-all cursor-pointer"
        >
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}

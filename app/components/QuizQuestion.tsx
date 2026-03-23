"use client";

import { Question } from "../quizData";

interface QuizQuestionProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (personalityId: string) => void;
}

export default function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
}: QuizQuestionProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-xl">
        {/* Progress bar */}
        <div className="flex gap-2 mb-10">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <div
              key={i}
              className={`h-[3px] flex-1 rounded-full ${
                i <= questionIndex
                  ? "bg-gradient-to-r from-[#ff6b35] to-[#f7c948]"
                  : "bg-[#222]"
              }`}
            />
          ))}
        </div>

        {/* Question number */}
        <p className="text-xs font-medium tracking-[3px] uppercase text-[#555] mb-4">
          Question {questionIndex + 1} of {totalQuestions}
        </p>

        {/* Question text */}
        <h2 className="text-2xl font-bold text-white mb-8 leading-relaxed">
          {question.question}
        </h2>

        {/* Answer options */}
        <div className="flex flex-col gap-3">
          {question.answers.map((answer, i) => (
            <button
              key={i}
              onClick={() => onAnswer(answer.personality)}
              className="flex items-center gap-4 border border-[#333] rounded-xl px-5 py-4 text-left text-[#ccc] font-medium hover:border-[#ff6b35] hover:bg-[rgba(255,107,53,0.08)] hover:text-white transition-all cursor-pointer"
            >
              <span className="text-[#ff6b35] font-bold text-sm min-w-[24px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xl">{answer.emoji}</span>
              <span>{answer.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

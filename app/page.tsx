"use client";

import { useState } from "react";
import { questions, personalities, PersonalityType } from "./quizData";
import StartScreen from "./components/StartScreen";
import QuizQuestion from "./components/QuizQuestion";
import ResultScreen from "./components/ResultScreen";

type QuizState = "start" | "quiz" | "result";

export default function Home() {
  const [state, setState] = useState<QuizState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<PersonalityType | null>(null);

  const handleStart = () => {
    setState("quiz");
    setCurrentQuestion(0);
    setScores({});
    setResult(null);
  };

  const handleAnswer = (personalityId: string) => {
    const newScores = { ...scores, [personalityId]: (scores[personalityId] || 0) + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Find the winning personality
      let maxScore = 0;
      let winner: PersonalityType = "bold-adventurer";
      for (const [id, score] of Object.entries(newScores)) {
        if (score > maxScore) {
          maxScore = score;
          winner = id as PersonalityType;
        }
      }
      setResult(winner);
      setState("result");
    }
  };

  const handleRestart = () => {
    handleStart();
    setState("start");
  };

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      {state === "start" && <StartScreen onStart={handleStart} />}
      {state === "quiz" && (
        <QuizQuestion
          question={questions[currentQuestion]}
          questionIndex={currentQuestion}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {state === "result" && result && (
        <ResultScreen
          personality={personalities[result]}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}

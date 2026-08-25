"use client";

import React, { useState } from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { QuizQuestion } from "./QuizQuestion";
import { QuizResult } from "./QuizResult";
import { GlowButton } from "../ui/GlowButton";
import { Confetti } from "../effects/Confetti";
import { birthdayData } from "@/data/birthday";

export const CoupleQuiz: React.FC = () => {
  const quizQuestions = birthdayData.quiz;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [triggerConfetti, setTriggerConfetti] = useState(false);

  const handleSelectOption = (idx: number) => {
    setSelectedIndex(idx);
    if (idx === quizQuestions[currentQuestionIndex].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      setQuizCompleted(true);
      setTriggerConfetti(true);
      setTimeout(() => setTriggerConfetti(false), 2000);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <SectionReveal id="quiz" className="py-24 px-6 max-w-5xl mx-auto relative">
      <Confetti active={triggerConfetti} />

      <SectionHeading
        tag="Playful Moments"
        title="The Couple Quiz"
        subtitle="Let's test how well you remember our little history!"
      />

      {!quizCompleted ? (
        <div className="flex flex-col items-center">
          <QuizQuestion
            questionData={quizQuestions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={quizQuestions.length}
            onSelectOption={handleSelectOption}
            selectedIndex={selectedIndex}
          />

          {selectedIndex !== null && (
            <div className="mt-8">
              <GlowButton onClick={handleNextQuestion}>
                {currentQuestionIndex < quizQuestions.length - 1 ? "Next Question →" : "See Final Score ✨"}
              </GlowButton>
            </div>
          )}
        </div>
      ) : (
        <QuizResult score={score} total={quizQuestions.length} onRestart={handleRestart} />
      )}
    </SectionReveal>
  );
};

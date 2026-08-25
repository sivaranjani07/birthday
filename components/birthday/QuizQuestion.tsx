"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { QuizQuestionData } from "@/data/birthday";

interface QuizQuestionProps {
  questionData: QuizQuestionData;
  currentIndex: number;
  totalQuestions: number;
  onSelectOption: (optionIndex: number) => void;
  selectedIndex: number | null;
}

export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  questionData,
  currentIndex,
  totalQuestions,
  onSelectOption,
  selectedIndex,
}) => {
  return (
    <GlassCard className="p-6 md:p-10 max-w-2xl mx-auto border border-rose-500/30">
      <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-4">
        <span>QUESTION {currentIndex + 1} OF {totalQuestions}</span>
        <span className="bg-rose-950 px-2.5 py-0.5 rounded-full border border-rose-500/30">
          Couple Trivia 💕
        </span>
      </div>

      <h3 className="font-heading text-xl md:text-2xl font-bold text-amber-100 mb-6">
        {questionData.question}
      </h3>

      <div className="space-y-3">
        {questionData.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = questionData.correctIndex === idx;

          let btnStyles = "border-rose-500/20 text-rose-100 hover:border-amber-400/50 hover:bg-white/5";

          if (selectedIndex !== null) {
            if (isSelected && isCorrect) {
              btnStyles = "border-emerald-500 bg-emerald-950/60 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.4)]";
            } else if (isSelected && !isCorrect) {
              btnStyles = "border-rose-500 bg-rose-950/60 text-rose-200";
            } else if (isCorrect) {
              btnStyles = "border-emerald-500/80 bg-emerald-950/40 text-emerald-200";
            }
          }

          return (
            <motion.button
              key={idx}
              whileHover={{ scale: selectedIndex === null ? 1.01 : 1 }}
              whileTap={{ scale: selectedIndex === null ? 0.98 : 1 }}
              disabled={selectedIndex !== null}
              onClick={() => onSelectOption(idx)}
              className={`w-full p-4 rounded-xl text-left text-sm md:text-base font-sans transition-all duration-300 border backdrop-blur-md flex items-center justify-between cursor-pointer ${btnStyles}`}
            >
              <span>{option}</span>
              {selectedIndex !== null && isSelected && (
                <span className="text-sm font-bold ml-2">
                  {isCorrect ? "✨ Correct!" : "❤️ Nice try!"}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {selectedIndex !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 rounded-xl bg-rose-950/40 border border-amber-400/30 text-rose-200 text-xs md:text-sm italic"
        >
          {questionData.explanation}
        </motion.div>
      )}
    </GlassCard>
  );
};

"use client";

import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { GlowButton } from "../ui/GlowButton";
import { Heart, RefreshCw } from "lucide-react";

interface QuizResultProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({ score, total, onRestart }) => {
  return (
    <GlassCard className="p-8 md:p-12 max-w-xl mx-auto text-center border-2 border-amber-400/50 shadow-[0_0_35px_rgba(251,191,36,0.3)]">
      <div className="w-16 h-16 rounded-full bg-rose-900/60 border border-amber-400/50 flex items-center justify-center mx-auto mb-4 text-amber-300">
        <Heart size={32} className="fill-rose-500 text-rose-500" />
      </div>

      <h3 className="font-heading text-3xl md:text-4xl font-bold text-amber-100 mb-2">
        You know us pretty well 😂❤️
      </h3>

      <p className="text-lg text-amber-300 font-semibold mb-4">
        Score: {score} / {total}
      </p>

      <p className="text-sm md:text-base text-rose-100 font-light leading-relaxed mb-8">
        No matter what the official score says, you and I are an unbeatable team. Thank you for making every day of our life together so fun, romantic, and memorable.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <GlowButton onClick={onRestart} variant="secondary" icon={<RefreshCw size={18} />}>
          Play Again
        </GlowButton>

        <GlowButton
          onClick={() => {
            const el = document.getElementById("letter");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          icon={<Heart size={18} className="fill-white" />}
        >
          Read My Letter →
        </GlowButton>
      </div>
    </GlassCard>
  );
};

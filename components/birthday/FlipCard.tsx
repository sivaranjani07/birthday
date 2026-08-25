"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { FlipCardData } from "@/data/birthday";

interface FlipCardProps extends FlipCardData {
  isFlipped: boolean;
  onFlip: () => void;
  index: number;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  numberTag,
  frontIcon,
  message,
  isFlipped,
  onFlip,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative w-full h-[280px] cursor-pointer perspective-1000 select-none"
      onClick={onFlip}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full h-full transform-style-3d relative"
      >
        {/* Front of Card */}
        <GlassCard className="absolute inset-0 p-6 flex flex-col items-center justify-between text-center border-2 border-rose-500/30 backface-hidden bg-gradient-to-b from-[#1a0826] via-[#12051c] to-[#0a0310] hover:border-amber-400/50 transition-colors">
          <div className="w-full flex items-center justify-between">
            <span className="font-heading text-xl font-bold text-amber-300/80">
              {numberTag}
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          </div>

          <div className="flex flex-col items-center">
            <span className="text-5xl mb-2 drop-shadow-[0_0_15px_rgba(225,29,72,0.6)]">
              {frontIcon}
            </span>
            <span className="text-xs uppercase tracking-widest text-rose-300/70 font-sans mt-2 font-medium">
              Tap to Reveal Secret
            </span>
          </div>

          <div className="w-full py-1.5 rounded-full bg-rose-950/50 border border-rose-500/20 text-[11px] text-amber-200/90 font-medium tracking-wide">
            Secret #{numberTag}
          </div>
        </GlassCard>

        {/* Back of Card */}
        <GlassCard className="absolute inset-0 p-6 flex flex-col items-center justify-between text-center border-2 border-amber-400/60 backface-hidden rotate-y-180 bg-gradient-to-b from-[#2a061e] via-[#1c0414] to-[#0e020a] shadow-[0_0_35px_rgba(251,191,36,0.4)]">
          <div className="w-full flex items-center justify-between text-amber-300 text-xs font-semibold">
            <span>DISCOVERED</span>
            <span>{frontIcon}</span>
          </div>

          <p className="text-sm md:text-base text-rose-100 font-light leading-relaxed font-sans my-auto">
            "{message}"
          </p>

          <span className="text-[10px] text-amber-300/60 uppercase tracking-wider">
            ❤️ Chapter 27 Secret
          </span>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
};

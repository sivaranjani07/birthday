"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { HeartParticles } from "../effects/HeartParticles";
import { LoveReason } from "@/data/birthday";

interface LoveReasonCardProps {
  reason: LoveReason;
  index: number;
}

export const LoveReasonCard: React.FC<LoveReasonCardProps> = ({ reason, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [triggerHeart, setTriggerHeart] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      setTriggerHeart(true);
      setTimeout(() => setTriggerHeart(false), 800);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative min-h-[220px] cursor-pointer perspective-1000 select-none"
      onClick={handleCardClick}
    >
      <HeartParticles trigger={triggerHeart} />

      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full h-full transform-style-3d relative"
      >
        {/* Front of Card */}
        <GlassCard className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center border border-rose-500/25 backface-hidden bg-gradient-to-b from-[#180a24]/80 to-[#0f0516]/90">
          <span className="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
            {reason.icon}
          </span>

          <h3 className="font-heading text-lg font-bold text-amber-100 mb-1">
            {reason.title}
          </h3>

          <p className="text-xs text-rose-300/70 font-sans font-light">
            {reason.subtitle}
          </p>

          <span className="mt-4 text-[11px] uppercase tracking-wider text-amber-300/80 font-medium bg-rose-950/60 px-3 py-1 rounded-full border border-amber-400/20">
            Tap to reveal ❤️
          </span>
        </GlassCard>

        {/* Back of Card */}
        <GlassCard className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center border border-amber-400/40 backface-hidden rotate-y-180 bg-gradient-to-b from-[#250920] to-[#120414] shadow-[0_0_25px_rgba(225,29,72,0.4)]">
          <span className="text-xs font-semibold text-amber-300 uppercase tracking-widest mb-2">
            Reason #{reason.id}
          </span>
          <p className="text-xs md:text-sm text-rose-100 leading-relaxed font-light font-sans">
            "{reason.message}"
          </p>
          <span className="mt-3 text-[10px] text-rose-400/60 uppercase tracking-wider">
            Click again to flip back
          </span>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
};

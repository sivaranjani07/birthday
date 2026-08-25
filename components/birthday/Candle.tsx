"use client";

import React from "react";
import { motion } from "framer-motion";
import { SmokeEffect } from "../effects/SmokeEffect";

interface CandleProps {
  isLit: boolean;
  flickerAggressive?: boolean;
}

export const Candle: React.FC<CandleProps> = ({ isLit, flickerAggressive = false }) => {
  return (
    <div className="relative flex flex-col items-center z-30">
      {/* Flame */}
      {isLit && (
        <motion.div
          animate={
            flickerAggressive
              ? {
                  scale: [1, 1.4, 0.4, 1.2, 0.2],
                  x: [0, 8, -8, 12, -4],
                  rotate: [0, 20, -25, 15, -10],
                  opacity: [1, 0.8, 0.4, 0.9, 0.1],
                }
              : {
                  scale: [1, 1.08, 0.96, 1],
                  rotate: [-1, 2, -2, 1],
                }
          }
          transition={
            flickerAggressive
              ? { duration: 0.8, ease: "easeInOut" }
              : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative w-7 h-11 mb-1 origin-bottom cursor-pointer"
        >
          {/* Outer Glowing Flame Aura */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-rose-600 via-amber-400 to-amber-100 blur-sm shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-flame" />

          {/* Inner Flame Core */}
          <div className="absolute inset-1.5 rounded-full bg-gradient-to-t from-amber-500 via-amber-200 to-white" />
        </motion.div>
      )}

      {/* Smoke Rising Effect when extinguished */}
      <SmokeEffect active={!isLit} />

      {/* Candle Wick */}
      <div className="w-1.5 h-3 bg-neutral-800 rounded-t-sm" />

      {/* Candle Body */}
      <div className="w-6 h-16 rounded-t-sm bg-gradient-to-r from-amber-200 via-rose-100 to-amber-200 shadow-md border-x border-amber-300/40 relative overflow-hidden">
        {/* Candle Stripe Details */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_40%,rgba(225,29,72,0.3)_40%,rgba(225,29,72,0.3)_60%,transparent_60%)] [background-size:12px_12px]" />
      </div>
    </div>
  );
};

"use client";

import React from "react";
import { motion } from "framer-motion";

interface SmokeEffectProps {
  active: boolean;
}

export const SmokeEffect: React.FC<SmokeEffectProps> = ({ active }) => {
  if (!active) return null;

  const smokeParticles = Array.from({ length: 8 });

  return (
    <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-30 flex flex-col items-center">
      {smokeParticles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.8, y: 0, scale: 0.4, x: 0 }}
          animate={{
            opacity: 0,
            y: -120 - i * 15,
            scale: 2.2 + i * 0.3,
            x: (i % 2 === 0 ? 1 : -1) * (20 + i * 8),
          }}
          transition={{
            duration: 2.5 + i * 0.3,
            ease: "easeOut",
            delay: i * 0.15,
          }}
          className="absolute w-6 h-6 rounded-full bg-gradient-to-t from-gray-400/40 via-gray-300/20 to-transparent blur-md"
        />
      ))}
    </div>
  );
};

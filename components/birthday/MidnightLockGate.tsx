"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Heart } from "lucide-react";
import { birthdayData } from "@/data/birthday";

interface MidnightLockGateProps {
  onUnlock: () => void;
}

export const MidnightLockGate: React.FC<MidnightLockGateProps> = ({ onUnlock }) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const targetDate = new Date(birthdayData.unlockDateTime).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        onUnlock();
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [onUnlock]);

  if (isUnlocked) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(12px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07050d] text-white px-6 overflow-hidden select-none"
    >
      {/* Ambient Pulsing Backlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-950/50 via-black to-[#07050d]" />
      <div className="absolute w-[500px] h-[500px] bg-rose-600/15 rounded-full blur-[160px] animate-pulse pointer-events-none" />

      {/* Lock Icon */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-rose-600 via-rose-700 to-amber-600 border-2 border-amber-300 shadow-[0_0_40px_rgba(225,29,72,0.8)] flex items-center justify-center mb-6"
      >
        <Lock className="w-9 h-9 text-white drop-shadow-md" />
      </motion.div>

      {/* Title & Teaser */}
      <div className="relative z-10 text-center max-w-xl mb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs tracking-widest uppercase mb-4">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
          Midnight Birthday Lock 🔒
        </span>

        <h1 className="font-heading heading-clamp-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight">
          Shh... Not Yet! 🤫❤️
        </h1>

        <p className="mt-3 text-base md:text-xl text-rose-200/80 font-light leading-relaxed font-sans">
          {birthdayData.husbandName}'s 27th Birthday Surprise unlocks automatically at midnight!
        </p>
      </div>

      {/* Live Countdown Display */}
      {timeLeft && (
        <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-6 my-6">
          {/* Hours Box */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl glass-panel border border-amber-400/40 flex items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.3)]">
              <span className="font-heading text-3xl sm:text-4xl font-bold text-amber-200">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-rose-300/70 mt-2 font-medium">
              Hours
            </span>
          </div>

          <span className="font-heading text-3xl text-amber-400 font-bold mb-6">:</span>

          {/* Minutes Box */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl glass-panel border border-amber-400/40 flex items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.3)]">
              <span className="font-heading text-3xl sm:text-4xl font-bold text-amber-200">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-rose-300/70 mt-2 font-medium">
              Minutes
            </span>
          </div>

          <span className="font-heading text-3xl text-amber-400 font-bold mb-6">:</span>

          {/* Seconds Box */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl glass-panel border border-amber-400/40 flex items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.3)]">
              <span className="font-heading text-3xl sm:text-4xl font-bold text-rose-300 animate-pulse">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-rose-300/70 mt-2 font-medium">
              Seconds
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

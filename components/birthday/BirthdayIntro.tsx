"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlowButton } from "../ui/GlowButton";
import { Sparkles, Heart } from "lucide-react";

interface BirthdayIntroProps {
  onEnter: () => void;
}

export const BirthdayIntro: React.FC<BirthdayIntroProps> = ({ onEnter }) => {
  const [step, setStep] = useState(0);

  const introSteps = [
    { text: "Hey Love ❤️", sub: "Take a deep breath...", delay: 2200 },
    { text: "I made something special for you...", sub: "Just for your eyes", delay: 2500 },
    { text: "Because today isn't just another day.", sub: "It's a celebration of you", delay: 2500 },
    { text: "It's YOUR day.", sub: "Your 27th Chapter Begins ✨", delay: 2800 },
  ];

  useEffect(() => {
    if (step < introSteps.length - 1) {
      const timer = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, introSteps[step].delay);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050308] text-white px-6 overflow-hidden select-none"
    >
      {/* Background Starfield Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-950/40 via-black to-[#050308]" />
      
      {/* Ambient Pulsing Halo */}
      <div className="absolute w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[140px] animate-pulse pointer-events-none" />

      {/* Floating Sparkle Icons */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 15, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-12 text-amber-300/40 pointer-events-none"
      >
        <Sparkles size={36} />
      </motion.div>

      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -20, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 right-16 text-rose-400/30 pointer-events-none"
      >
        <Heart size={42} />
      </motion.div>

      {/* Animated Text Sequence */}
      <div className="relative z-10 text-center max-w-2xl min-h-[180px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 25, filter: "blur(10px)", scale: 0.96 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, y: -25, filter: "blur(10px)", scale: 1.04 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="font-heading heading-clamp-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight leading-tight">
              {introSteps[step].text}
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-rose-200/70 font-light tracking-wide font-sans">
              {introSteps[step].sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Final Entrance Button */}
      <AnimatePresence>
        {step === introSteps.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="relative z-20 mt-12"
          >
            <GlowButton size="lg" onClick={onEnter} icon={<Sparkles className="w-5 h-5 text-amber-300" />}>
              Enter Your Birthday Surprise →
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

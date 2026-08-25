"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Confetti } from "../effects/Confetti";
import { Fireworks } from "../effects/Fireworks";
import { GlowButton } from "../ui/GlowButton";

interface CelebrationEffectProps {
  active: boolean;
}

export const CelebrationEffect: React.FC<CelebrationEffectProps> = ({ active }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) {
      setStep(0);
      return;
    }

    // Step sequence timing orchestration
    const timers: NodeJS.Timeout[] = [];

    // Step 1 & 2: Calm pause after smoke
    timers.push(setTimeout(() => setStep(1), 800));

    // Step 3: Confetti & Fireworks burst
    timers.push(setTimeout(() => setStep(2), 1600));

    // Step 4: Glowing 27 reveal
    timers.push(setTimeout(() => setStep(3), 2800));

    // Step 5: Wish made text
    timers.push(setTimeout(() => setStep(4), 4200));

    // Step 6: And just like that...
    timers.push(setTimeout(() => setStep(5), 5800));

    // Step 7: Chapter 27 begins
    timers.push(setTimeout(() => setStep(6), 7500));

    return () => timers.forEach(clearTimeout);
  }, [active]);

  if (!active) return null;

  return (
    <div className="relative w-full flex flex-col items-center justify-center text-center mt-10">
      <Confetti active={step >= 2} />
      <Fireworks active={step >= 2} />

      {step >= 3 && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="font-heading text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-300 to-amber-200 drop-shadow-[0_0_40px_rgba(251,191,36,0.8)] my-4"
        >
          27
        </motion.div>
      )}

      {step >= 4 && (
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-3xl md:text-5xl font-bold text-amber-200 mb-2"
        >
          Wish made? ❤️
        </motion.h3>
      )}

      {step >= 5 && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl md:text-2xl text-rose-200/80 font-light italic mb-2"
        >
          And just like that...
        </motion.p>
      )}

      {step >= 6 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <h4 className="font-heading text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 mb-4">
            Chapter 27 begins. ✨
          </h4>
          <p className="text-lg md:text-xl text-rose-100 font-light max-w-xl mb-8">
            "I hope this chapter is your happiest one yet."
          </p>

          <GlowButton
            onClick={() => {
              const el = document.getElementById("wishes");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            One Last Surprise →
          </GlowButton>
        </motion.div>
      )}
    </div>
  );
};

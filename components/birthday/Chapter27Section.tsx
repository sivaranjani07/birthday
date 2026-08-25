"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "../ui/SectionReveal";
import { birthdayData } from "@/data/birthday";

export const Chapter27Section: React.FC = () => {
  const { title, ageNumber, subtitle, orbitWords, finalQuote } = birthdayData.chapter27;

  return (
    <SectionReveal id="chapter27" className="py-28 px-6 max-w-6xl mx-auto text-center relative overflow-hidden">
      {/* Top Section Tag */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/70 border border-rose-500/30 text-rose-300 text-xs tracking-widest uppercase mb-4"
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        {title}
      </motion.div>

      <h2 className="font-heading text-xl md:text-2xl text-amber-200/80 font-light mb-12 tracking-wide">
        "{subtitle}"
      </h2>

      {/* Orbiting Ring Center Stage */}
      <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto flex items-center justify-center my-8">
        {/* Ambient Pulsing Backlight */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-600/30 via-amber-500/20 to-rose-900/30 blur-3xl animate-pulse" />

        {/* Outer Circular Ring Guide */}
        <div className="absolute inset-4 rounded-full border border-rose-500/20 shadow-[0_0_30px_rgba(225,29,72,0.2)]" />

        {/* Central Giant Glowing 27 */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 font-heading text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-amber-100 via-rose-300 to-amber-200 drop-shadow-[0_0_35px_rgba(251,191,36,0.6)]"
        >
          {ageNumber}
        </motion.div>

        {/* Orbiting Kinetic Words */}
        {orbitWords.map((word, idx) => {
          const count = orbitWords.length;
          const angle = (idx / count) * 360;
          return (
            <motion.div
              key={word}
              animate={{ rotate: 360 }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                transform: `rotate(${angle}deg)`,
              }}
              className="pointer-events-none"
            >
              <div
                style={{
                  transform: `translateY(-140px) rotate(-${angle}deg)`,
                }}
                className="inline-block px-3 py-1 rounded-full bg-rose-950/80 border border-amber-400/30 text-amber-200 text-xs font-semibold tracking-wider shadow-lg"
              >
                ✨ {word}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Final Quote Reveal */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-heading heading-clamp-md font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-100 to-amber-100 mt-12 tracking-tight"
      >
        {finalQuote}
      </motion.h3>
    </SectionReveal>
  );
};

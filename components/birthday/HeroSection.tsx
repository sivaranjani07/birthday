"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import { birthdayData } from "@/data/birthday";

export const HeroSection: React.FC = () => {
  const { greeting, title, subtitle, scrollText } = birthdayData.hero;

  const scrollToStory = () => {
    const el = document.getElementById("story");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden bg-gradient-to-b from-[#07050d] via-[#140618] to-[#07050d]"
    >
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2, y: 100 }}
            animate={{
              y: [-20, -120, -20],
              x: [(i % 2 === 0 ? -1 : 1) * 15, (i % 2 === 0 ? 1 : -1) * 30, (i % 2 === 0 ? -1 : 1) * 15],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5,
            }}
            style={{
              top: `${15 + i * 14}%`,
              left: `${10 + i * 15}%`,
            }}
            className="absolute text-rose-500/20"
          >
            <Heart size={28 + i * 6} />
          </motion.div>
        ))}
      </div>

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        {/* Top Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/70 border border-rose-500/30 text-rose-200 text-sm tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(225,29,72,0.3)]"
        >
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
          <span>{greeting}</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading heading-clamp-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight leading-[1.05]"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg md:text-2xl text-rose-200/80 font-light max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* Accent Golden Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="h-[2px] w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-8 origin-center"
        />
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        onClick={scrollToStory}
        className="absolute bottom-10 z-10 flex flex-col items-center gap-2 text-rose-300/70 hover:text-amber-200 transition-colors duration-300 cursor-pointer group"
      >
        <span className="text-xs uppercase tracking-widest font-sans group-hover:tracking-wider transition-all duration-300">
          {scrollText}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-amber-300" />
        </motion.div>
      </motion.button>
    </section>
  );
};

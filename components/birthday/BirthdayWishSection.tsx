"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "../ui/SectionReveal";
import { Heart } from "lucide-react";
import { birthdayData } from "@/data/birthday";

export const BirthdayWishSection: React.FC = () => {
  const wishes = birthdayData.wishes;

  return (
    <SectionReveal id="wishes" className="min-h-screen py-24 px-6 max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative">
      <div className="space-y-8 my-auto">
        {/* Wish Line 0 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/70 border border-rose-500/30 text-rose-300 text-xs tracking-widest uppercase"
        >
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          <span>{wishes[0]}</span>
        </motion.div>

        {/* Wish Line 1 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-heading text-2xl md:text-3xl text-rose-100 font-light leading-relaxed max-w-2xl mx-auto"
        >
          "{wishes[1]}"
        </motion.p>

        {/* Sequential Wish Pills */}
        <div className="flex flex-wrap justify-center gap-4 py-6">
          {[2, 3, 4, 5].map((idx, i) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
              className="px-5 py-2 rounded-full glass-panel border border-amber-400/30 text-amber-200 text-base md:text-lg font-medium shadow-md"
            >
              ❤️ {wishes[idx]}
            </motion.span>
          ))}
        </div>

        {/* Final Big Headline */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="font-heading heading-clamp-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight pt-6 flex items-center justify-center gap-3"
        >
          {wishes[6]}
        </motion.h2>
      </div>

      {/* Decorative Heart Accent */}
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-12 text-rose-500"
      >
        <Heart size={40} className="fill-rose-500" />
      </motion.div>
    </SectionReveal>
  );
};

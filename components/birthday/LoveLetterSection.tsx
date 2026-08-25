"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Envelope } from "./Envelope";
import { GlowButton } from "../ui/GlowButton";
import { Heart } from "lucide-react";
import { birthdayData } from "@/data/birthday";

export const LoveLetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const letter = birthdayData.loveLetter;

  return (
    <SectionReveal id="letter" className="py-24 px-6 max-w-5xl mx-auto text-center relative">
      <SectionHeading
        tag="Personal Note"
        title="A Letter For You 💌"
        subtitle="Tap the wax seal to unseal my heart."
      />

      <div className="flex flex-col items-center">
        {!isOpen ? (
          <Envelope isOpen={isOpen} onOpen={() => setIsOpen(true)} />
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative max-w-3xl w-full p-8 md:p-14 rounded-3xl bg-[#fffdfa] text-gray-900 border-4 border-amber-300 shadow-[0_0_50px_rgba(251,191,36,0.3)] text-left font-sans"
            >
              {/* Romantic Letter Top Header */}
              <div className="flex items-center justify-between border-b border-rose-200 pb-4 mb-6">
                <span className="font-cursive text-3xl font-bold text-rose-900">
                  {letter.salutation}
                </span>
                <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
              </div>

              {/* Letter Cursive Body */}
              <p className="font-cursive text-2xl md:text-3xl text-rose-950 font-medium leading-relaxed mb-6">
                {letter.intro}
              </p>

              <div className="space-y-4 text-base md:text-lg text-gray-800 leading-relaxed font-sans font-light">
                {letter.bodyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Closing & Signature */}
              <div className="mt-8 pt-6 border-t border-rose-200 text-right">
                <p className="font-sans text-base text-gray-700 italic">{letter.closing}</p>
                <p className="font-cursive text-3xl font-bold text-rose-900 mt-2">
                  {letter.signature}
                </p>
              </div>

              {/* Continue Button */}
              <div className="mt-10 flex justify-center">
                <GlowButton
                  onClick={() => {
                    const el = document.getElementById("chapter27");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Enter Chapter 27 →
                </GlowButton>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </SectionReveal>
  );
};

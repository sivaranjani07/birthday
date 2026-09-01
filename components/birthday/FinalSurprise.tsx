"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionReveal } from "../ui/SectionReveal";
import { GlowButton } from "../ui/GlowButton";
import { Confetti } from "../effects/Confetti";
import { Fireworks } from "../effects/Fireworks";
import { Heart } from "lucide-react";
import { birthdayData } from "@/data/birthday";

export const FinalSurprise: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [triggerEffects, setTriggerEffects] = useState(false);
  const { teaserTitle, buttonText, heartMessage, birthdayWish, finalPhotoSrc, photoCaption } = birthdayData.finalSurprise;

  const handleOpenSurprise = () => {
    setIsOpen(true);
    setTriggerEffects(true);
    setTimeout(() => setTriggerEffects(false), 3000);
  };

  return (
    <SectionReveal id="final" className="py-24 px-6 max-w-5xl mx-auto text-center relative">
      <Confetti active={triggerEffects} />
      <Fireworks active={triggerEffects} />

      {!isOpen ? (
        <div className="flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-5xl font-bold text-amber-200 mb-8"
          >
            {teaserTitle}
          </motion.h2>

          <GlowButton size="lg" onClick={handleOpenSurprise} icon={<Heart size={20} className="fill-white" />}>
            {buttonText}
          </GlowButton>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center max-w-3xl mx-auto"
          >
            {/* Heartbeat Pulsing Icon */}
            <motion.div
              animate={{ scale: [1, 1.25, 1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-full bg-rose-600/30 border-2 border-rose-500 shadow-[0_0_40px_rgba(225,29,72,0.8)] flex items-center justify-center mb-6 text-rose-500"
            >
              <Heart size={40} className="fill-rose-500" />
            </motion.div>

            {/* Headline Messages */}
            <h2 className="font-heading heading-clamp-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight mb-2">
              {heartMessage}
            </h2>

            <p className="text-xl md:text-2xl text-amber-300 font-light mb-10">
              {birthdayWish}
            </p>

            {/* Final Cinematic Photo Frame */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative w-full h-[380px] md:h-[500px] rounded-3xl overflow-hidden glass-panel border-4 border-amber-400/60 shadow-[0_0_60px_rgba(251,191,36,0.4)] my-6"
            >
              <Image
                src={finalPhotoSrc}
                alt="Our Final Surprise Photo"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0310] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 inset-x-6 text-center">
                <p className="font-cursive text-3xl md:text-4xl text-amber-200 font-bold drop-shadow-md">
                  "{photoCaption}"
                </p>
              </div>
            </motion.div>

            {/* Footer Romance Message */}
            <p className="mt-8 text-xs text-rose-300/60 uppercase tracking-widest font-sans">
              Handcrafted with love for your 27th Birthday ❤️
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </SectionReveal>
  );
};

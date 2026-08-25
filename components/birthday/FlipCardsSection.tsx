"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { FlipCard } from "./FlipCard";
import { FlipCardProgress } from "./FlipCardProgress";
import { GlowButton } from "../ui/GlowButton";
import { Confetti } from "../effects/Confetti";
import { HeartParticles } from "../effects/HeartParticles";
import { birthdayData } from "@/data/birthday";

export const FlipCardsSection: React.FC = () => {
  const cards = birthdayData.flipCards;
  const [openedCardIds, setOpenedCardIds] = useState<number[]>([]);
  const [showAllDiscoveredMessage, setShowAllDiscoveredMessage] = useState(false);
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const [triggerHeart, setTriggerHeart] = useState(false);

  const handleCardFlip = (id: number) => {
    let updated: number[];
    if (openedCardIds.includes(id)) {
      updated = openedCardIds.filter((cardId) => cardId !== id);
    } else {
      updated = [...openedCardIds, id];
    }
    setOpenedCardIds(updated);

    if (updated.length === cards.length && !showAllDiscoveredMessage) {
      setShowAllDiscoveredMessage(true);
      setTriggerConfetti(true);
      setTriggerHeart(true);
      setTimeout(() => {
        setTriggerConfetti(false);
        setTriggerHeart(false);
      }, 1500);
    }
  };

  const handleContinue = () => {
    const el = document.getElementById("quiz");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SectionReveal id="cards" className="py-24 px-6 max-w-7xl mx-auto relative">
      <Confetti active={triggerConfetti} />
      <HeartParticles trigger={triggerHeart} />

      <SectionHeading
        tag="Secret Messages"
        title="5 Little Things I Want You To Know"
        subtitle="Don't just read them... discover them."
      />

      <FlipCardProgress count={openedCardIds.length} total={cards.length} />

      {/* 5 Flip Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {cards.map((card, index) => (
          <FlipCard
            key={card.id}
            {...card}
            index={index}
            isFlipped={openedCardIds.includes(card.id)}
            onFlip={() => handleCardFlip(card.id)}
          />
        ))}
      </div>

      {/* Completion Banner Reveal */}
      <AnimatePresence>
        {openedCardIds.length === cards.length && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-14 p-8 rounded-3xl glass-panel border-2 border-amber-400/60 text-center max-w-2xl mx-auto shadow-[0_0_40px_rgba(251,191,36,0.3)] bg-gradient-to-b from-[#200824] to-[#100315]"
          >
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-amber-200 mb-2">
              You found all five...
            </h3>
            <p className="text-rose-100 text-base md:text-lg font-light mb-6 font-sans">
              Of course, there are a million more reasons I love you. ❤️
            </p>
            <GlowButton onClick={handleContinue}>Continue →</GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionReveal>
  );
};

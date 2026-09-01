"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { MidnightLockGate } from "@/components/birthday/MidnightLockGate";
import { BirthdayIntro } from "@/components/birthday/BirthdayIntro";
import { BirthdayExperience } from "@/components/birthday/BirthdayExperience";

export default function BirthdayPage() {
  const [isGateUnlocked, setIsGateUnlocked] = useState(false);
  const [introCompleted, setIntroCompleted] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#07050d] text-[#f5f0eb]">
      <AnimatePresence mode="wait">
        {!isGateUnlocked ? (
          <MidnightLockGate key="gate" onUnlock={() => setIsGateUnlocked(true)} />
        ) : !introCompleted ? (
          <BirthdayIntro key="intro" onEnter={() => setIntroCompleted(true)} />
        ) : (
          <BirthdayExperience key="experience" />
        )}
      </AnimatePresence>
    </main>
  );
}

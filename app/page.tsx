"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BirthdayIntro } from "@/components/birthday/BirthdayIntro";
import { BirthdayExperience } from "@/components/birthday/BirthdayExperience";

export default function BirthdayPage() {
  const [introCompleted, setIntroCompleted] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#07050d] text-[#f5f0eb]">
      <AnimatePresence mode="wait">
        {!introCompleted ? (
          <BirthdayIntro key="intro" onEnter={() => setIntroCompleted(true)} />
        ) : (
          <BirthdayExperience key="experience" />
        )}
      </AnimatePresence>
    </main>
  );
}

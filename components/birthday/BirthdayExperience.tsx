"use client";

import React from "react";
import { BackgroundEffects } from "../effects/BackgroundEffects";
import { CursorGlow } from "../effects/CursorGlow";
import { FloatingNavigation } from "./FloatingNavigation";
import { HeroSection } from "./HeroSection";
import { StorySection } from "./StorySection";
import { MemorySection } from "./MemorySection";
import { HandCricketSection } from "./HandCricketSection";
import { FlipCardsSection } from "./FlipCardsSection";
import { CoupleQuiz } from "./CoupleQuiz";
import { LoveLetterSection } from "./LoveLetterSection";
import { Chapter27Section } from "./Chapter27Section";
import { BirthdayCakeSection } from "./BirthdayCakeSection";
import { BirthdayWishSection } from "./BirthdayWishSection";
import { FinalSurprise } from "./FinalSurprise";
import { MusicToggle } from "./MusicToggle";

export const BirthdayExperience: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Atmosphere Background Effects */}
      <BackgroundEffects />

      {/* Desktop Glowing Cursor */}
      <CursorGlow />

      {/* Fixed Navigation Bar */}
      <FloatingNavigation />

      {/* Floating Background Music Controller */}
      <MusicToggle />

      {/* Main Experience Flow */}
      <main className="relative z-10 space-y-12 md:space-y-20">
        <HeroSection />
        <StorySection />
        <MemorySection />
        <HandCricketSection />
        <FlipCardsSection />
        <CoupleQuiz />
        <LoveLetterSection />
        <Chapter27Section />
        <BirthdayCakeSection />
        <BirthdayWishSection />
        <FinalSurprise />
      </main>
    </div>
  );
};

"use client";

import React, { useState } from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { BirthdayCake } from "./BirthdayCake";
import { CandleBlower } from "./CandleBlower";
import { CelebrationEffect } from "./CelebrationEffect";

export const BirthdayCakeSection: React.FC = () => {
  const [isLit, setIsLit] = useState(true);
  const [flickerAggressive, setFlickerAggressive] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleBlowOut = () => {
    if (!isLit) return;

    // Step 1: Flicker aggressively
    setFlickerAggressive(true);

    // Step 2-4: Extinguish flame after brief flicker transition
    setTimeout(() => {
      setIsLit(false);
      setFlickerAggressive(false);
      setIsCelebrating(true);
    }, 900);
  };

  return (
    <SectionReveal id="cake" className="py-24 px-6 max-w-5xl mx-auto text-center relative">
      <SectionHeading
        tag="Make A Wish"
        title="Okay Birthday Boy... Make A Wish 🎂"
        subtitle="You only turn 27 once. So make this wish count."
      />

      <div className="flex flex-col items-center">
        {/* HTML/CSS 3D Birthday Cake */}
        <BirthdayCake isLit={isLit} flickerAggressive={flickerAggressive} />

        {/* Candle Blower Controls */}
        {isLit && <CandleBlower onBlowOut={handleBlowOut} />}

        {/* 10-Step Celebration Sequence */}
        <CelebrationEffect active={isCelebrating} />
      </div>
    </SectionReveal>
  );
};

"use client";

import React from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { LoveReasonCard } from "./LoveReasonCard";
import { birthdayData } from "@/data/birthday";

export const LoveReasonsSection: React.FC = () => {
  const reasons = birthdayData.loveReasons;

  return (
    <SectionReveal id="reasons" className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeading
        tag="From My Heart"
        title="Reasons I Love You ❤️"
        subtitle="There are endless reasons why you mean the world to me. Here are just a few..."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((reason, index) => (
          <LoveReasonCard key={reason.id} reason={reason} index={index} />
        ))}
      </div>
    </SectionReveal>
  );
};

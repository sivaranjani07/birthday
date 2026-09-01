"use client";

import React from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { HandCricketGame } from "./HandCricketGame";

export const HandCricketSection: React.FC = () => {
  return (
    <SectionReveal id="cricket" className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeading
        tag="1-v-1 Championship"
        title="Akilan vs Siva Hand Cricket 🏏"
        subtitle="Two persons, six hand digits, and one ultimate birthday champion!"
      />

      <HandCricketGame />
    </SectionReveal>
  );
};

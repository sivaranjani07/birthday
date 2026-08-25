"use client";

import React from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { MemoryGrid } from "./MemoryGrid";

export const MemorySection: React.FC = () => {
  return (
    <SectionReveal id="memories" className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeading
        tag="Precious Moments"
        title="Our Favorite Memories"
        subtitle="A collection of snapshots, smiles, and unforgettable adventures we've shared along the way."
      />
      <MemoryGrid />
    </SectionReveal>
  );
};

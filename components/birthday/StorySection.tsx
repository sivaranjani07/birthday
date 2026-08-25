"use client";

import React from "react";
import { SectionReveal } from "../ui/SectionReveal";
import { SectionHeading } from "../ui/SectionHeading";
import { StoryTimeline } from "./StoryTimeline";

export const StorySection: React.FC = () => {
  return (
    <SectionReveal id="story" className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeading
        tag="Chapter of Us"
        title="Our Little Story"
        subtitle="The milestones, memories, and magic that brought us right here to this very moment."
      />
      <StoryTimeline />
    </SectionReveal>
  );
};

"use client";

import React from "react";
import { motion } from "framer-motion";
import { TimelineItem } from "./TimelineItem";
import { birthdayData } from "@/data/birthday";

export const StoryTimeline: React.FC = () => {
  const items = birthdayData.storyTimeline;

  return (
    <div className="relative w-full max-w-5xl mx-auto py-6">
      {/* Central Drawing Vertical Line */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-transparent via-rose-500/50 to-transparent origin-top z-10"
      />

      {items.map((item, index) => (
        <TimelineItem key={item.id} item={item} index={index} />
      ))}
    </div>
  );
};

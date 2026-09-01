"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { Heart, Compass, Flame, Star } from "lucide-react";
import { StoryItem } from "@/data/birthday";

interface TimelineItemProps {
  item: StoryItem;
  index: number;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ item, index }) => {
  const isEven = index % 2 === 0;

  const renderIcon = (name: string) => {
    switch (name) {
      case "Sparkles":
        return <Star className="w-5 h-5 text-amber-300 fill-amber-300/40" />;
      case "Heart":
        return <Heart className="w-5 h-5 text-rose-400 fill-rose-400/30" />;
      case "Compass":
        return <Compass className="w-5 h-5 text-amber-200" />;
      case "Flame":
        return <Flame className="w-5 h-5 text-rose-500" />;
      default:
        return <Heart className="w-5 h-5 text-rose-400 fill-rose-400/30" />;
    }
  };

  return (
    <div className={`relative flex flex-col md:flex-row items-center w-full mb-12 md:mb-20 ${
      isEven ? "md:flex-row-reverse" : ""
    }`}>
      {/* Central Connector Node */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1c0824] border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.6)] flex items-center justify-center z-20"
      >
        {renderIcon(item.iconName)}
      </motion.div>

      {/* Content Card Side */}
      <div className="w-full md:w-1/2 pl-14 md:pl-0 md:px-10">
        <GlassCard className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300 bg-rose-950/60 px-3 py-1 rounded-full border border-rose-500/30">
              {item.tag}
            </span>
            <span className="text-xs text-rose-300/60 font-sans">{item.date}</span>
          </div>

          <h3 className="font-heading text-xl md:text-2xl font-bold text-amber-100 mt-2">
            {item.title}
          </h3>

          <p className="text-sm text-rose-300/80 font-medium mt-1 italic font-sans">
            "{item.subtitle}"
          </p>

          <p className="text-sm md:text-base text-rose-100/70 font-light mt-3 leading-relaxed">
            {item.description}
          </p>
        </GlassCard>
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block w-1/2" />
    </div>
  );
};

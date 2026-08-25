"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  subtitle,
  align = "center",
  className = "",
}) => {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={`flex flex-col mb-12 md:mb-16 relative ${alignmentClasses[align]} ${className}`}>
      {/* Background Subtle Glow Halo */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-32 bg-rose-600/15 blur-3xl rounded-full pointer-events-none" />

      {tag && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs tracking-widest uppercase mb-3.5 font-medium"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          {tag}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-heading heading-clamp-lg text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-100 to-amber-200 tracking-tight font-bold"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3.5 text-base md:text-xl text-rose-200/80 max-w-2xl font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Romantic Accent Bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="h-[2px] w-24 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent mt-6 origin-center"
      />
    </div>
  );
};

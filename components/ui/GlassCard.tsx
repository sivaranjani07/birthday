"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  intensity?: "low" | "medium" | "high";
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  glowOnHover = true,
  intensity = "medium",
  ...props
}) => {
  const intensityStyles = {
    low: "bg-black/30 backdrop-blur-md border-rose-900/20",
    medium: "bg-[#120a18]/70 backdrop-blur-xl border-rose-500/20 shadow-2xl",
    high: "bg-gradient-to-b from-[#1a0a24]/80 to-[#0c0414]/90 backdrop-blur-2xl border-rose-500/35 shadow-[0_10px_40px_rgba(0,0,0,0.6)]",
  };

  return (
    <motion.div
      whileHover={glowOnHover ? { y: -4, borderColor: "rgba(251, 191, 36, 0.4)" } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden ${intensityStyles[intensity]} ${
        glowOnHover ? "hover:shadow-[0_0_30px_rgba(114,9,44,0.45)]" : ""
      } ${className}`}
      {...props}
    >
      {/* Subtle Top Border Highlight */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />
      
      {children}
    </motion.div>
  );
};

"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: React.ReactNode;
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  onClick,
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm font-medium gap-2",
    md: "px-6 py-3 text-base font-medium gap-2.5",
    lg: "px-8 py-4 text-lg font-semibold gap-3",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#72092c] via-[#e11d48] to-[#991b1b] text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] hover:shadow-[0_0_35px_rgba(251,191,36,0.6)] border border-[#fbbf24]/30",
    secondary:
      "bg-gradient-to-r from-[#1c0e26] to-[#2d0a1e] text-[#fef08a] border border-[#fef08a]/30 shadow-[0_0_20px_rgba(114,9,44,0.4)] hover:border-[#fbbf24] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]",
    outline:
      "bg-black/40 text-[#f5f0eb] border border-rose-500/40 hover:border-amber-400 hover:text-amber-200 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] backdrop-blur-md",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.04, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center rounded-full transition-all duration-300 overflow-hidden group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {/* Ambient Inner Shimmer */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
      
      {/* Icon */}
      {icon && <span className="relative z-10 text-current transition-transform duration-300 group-hover:scale-110">{icon}</span>}
      
      {/* Button Text */}
      <span className="relative z-10 tracking-wide font-sans">{children}</span>
    </motion.button>
  );
};

"use client";

import React from "react";

interface HandGestureIconProps {
  runs: number;
  size?: "sm" | "md" | "lg";
  active?: boolean;
  className?: string;
}

export const HandGestureIcon: React.FC<HandGestureIconProps> = ({
  runs,
  size = "md",
  active = false,
  className = "",
}) => {
  const sizeClasses = {
    sm: "w-10 h-10 text-lg",
    md: "w-14 h-14 text-2xl",
    lg: "w-20 h-20 text-4xl",
  };

  const getGestureSymbol = (num: number) => {
    switch (num) {
      case 1:
        return "☝️";
      case 2:
        return "✌️";
      case 3:
        return "🤟";
      case 4:
        return "🖖";
      case 5:
        return "🖐️";
      case 6:
        return "🤙";
      default:
        return "✋";
    }
  };

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center rounded-2xl transition-all duration-300 select-none ${
        sizeClasses[size]
      } ${
        active
          ? "bg-gradient-to-b from-amber-500/30 via-rose-600/30 to-amber-400/20 border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.6)] scale-105 text-amber-200"
          : "bg-rose-950/40 border border-rose-500/30 text-rose-100 hover:border-amber-400/40 hover:bg-rose-900/40"
      } ${className}`}
    >
      <span className="leading-none transform transition-transform duration-300 active:scale-95">
        {getGestureSymbol(runs)}
      </span>
      <span className="text-[10px] font-extrabold text-amber-300 font-sans mt-0.5">
        {runs}
      </span>
    </div>
  );
};

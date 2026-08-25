"use client";

import React from "react";
import { Candle } from "./Candle";

interface BirthdayCakeProps {
  isLit: boolean;
  flickerAggressive?: boolean;
}

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ isLit, flickerAggressive }) => {
  return (
    <div className="relative flex flex-col items-center select-none py-6">
      {/* Candle Mounted on Top Tier */}
      <Candle isLit={isLit} flickerAggressive={flickerAggressive} />

      {/* Layer 1: Top Tier */}
      <div className="relative w-44 h-20 rounded-t-2xl bg-gradient-to-r from-[#4a041c] via-[#72092c] to-[#4a041c] border-t-2 border-x-2 border-amber-300/40 shadow-xl flex flex-col items-center justify-center overflow-hidden">
        {/* Top Frosting Drips */}
        <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-amber-100 via-rose-100 to-amber-100 rounded-b-xl opacity-90 shadow-sm" />
        
        {/* Cake Plaque "27" */}
        <div className="relative z-10 px-4 py-1 rounded-full bg-rose-950/80 border border-amber-400/60 shadow-[0_0_15px_rgba(251,191,36,0.5)]">
          <span className="font-heading text-xl font-bold text-amber-200 tracking-wider">
            27
          </span>
        </div>
      </div>

      {/* Layer 2: Middle Tier */}
      <div className="relative w-64 h-24 rounded-t-2xl bg-gradient-to-r from-[#2d0716] via-[#520722] to-[#2d0716] border-t-2 border-x-2 border-amber-400/30 shadow-2xl flex items-center justify-center -mt-1 overflow-hidden">
        {/* Frosting Drips Layer */}
        <div className="absolute top-0 inset-x-0 h-5 bg-gradient-to-r from-amber-200 via-rose-200 to-amber-200 rounded-b-2xl opacity-85" />

        {/* Decorative Rose Gold Pearls */}
        <div className="w-full flex items-center justify-around px-4">
          {[...Array(7)].map((_, i) => (
            <span
              key={i}
              className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-200 to-rose-400 border border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
            />
          ))}
        </div>
      </div>

      {/* Layer 3: Bottom Tier */}
      <div className="relative w-80 h-28 rounded-t-3xl bg-gradient-to-r from-[#17030c] via-[#3d0519] to-[#17030c] border-t-2 border-x-2 border-amber-400/40 shadow-2xl flex items-center justify-center -mt-1 overflow-hidden">
        {/* Frosting Drips Layer */}
        <div className="absolute top-0 inset-x-0 h-6 bg-gradient-to-r from-amber-100 via-rose-100 to-amber-100 rounded-b-2xl opacity-90" />

        {/* Decorative Ribbon */}
        <div className="w-full h-4 bg-gradient-to-r from-[#72092c] via-rose-600 to-[#72092c] border-y border-amber-300/40" />
      </div>

      {/* Cake Plate Stand */}
      <div className="w-96 h-6 rounded-full bg-gradient-to-r from-amber-300 via-rose-200 to-amber-300 border border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] -mt-1" />
    </div>
  );
};

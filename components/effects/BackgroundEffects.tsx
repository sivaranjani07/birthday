"use client";

import React from "react";
import { Sparkles } from "./Sparkles";

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#07050d]">
      {/* Dynamic Glowing Gradient Blobs */}
      <div className="absolute -top-40 -left-40 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-[#72092c]/25 via-[#4a041c]/15 to-transparent blur-[120px] animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#e11d48]/15 via-[#2d0a1e]/20 to-transparent blur-[140px]" />
      <div className="absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-gradient-to-t from-[#4a041c]/30 via-[#1c0e26]/30 to-transparent blur-[160px]" />

      {/* Ambient Starfield Sparkles */}
      <Sparkles count={35} />

      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
    </div>
  );
};

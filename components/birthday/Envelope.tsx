"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ isOpen, onOpen }) => {
  return (
    <div
      onClick={onOpen}
      className="relative w-[320px] sm:w-[420px] h-[220px] sm:h-[280px] cursor-pointer select-none mx-auto perspective-1000 group"
    >
      {/* Outer Glow Halo */}
      <div className="absolute inset-0 bg-rose-600/20 rounded-2xl blur-xl group-hover:bg-rose-500/40 transition-colors duration-500" />

      {/* Envelope Back Body */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#2d0a1b] to-[#17040e] border border-rose-500/40 shadow-2xl overflow-hidden">
        {/* Paper Corner Preview */}
        <motion.div
          animate={{ y: isOpen ? -60 : 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-6 top-6 bottom-0 bg-[#fffdfa] rounded-t-xl shadow-md p-6 flex flex-col items-center justify-start opacity-90"
        >
          <span className="font-cursive text-2xl text-rose-900 font-bold">
            For My Husband ❤️
          </span>
        </motion.div>

        {/* Envelope Side Flaps */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[160px] sm:border-l-[210px] border-l-[#220715] border-t-[110px] sm:border-t-[140px] border-t-transparent border-b-[110px] sm:border-b-[140px] border-b-transparent" />
          <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[160px] sm:border-r-[210px] border-r-[#220715] border-t-[110px] sm:border-t-[140px] border-t-transparent border-b-[110px] sm:border-b-[140px] border-b-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-0 border-b-[120px] sm:border-b-[150px] border-b-[#1c0512] border-x-[160px] sm:border-x-[210px] border-x-transparent" />
        </div>
      </div>

      {/* Top Triangular Flap */}
      <motion.div
        animate={{ rotateX: isOpen ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute top-0 inset-x-0 h-0 border-t-[120px] sm:border-t-[150px] border-t-[#380b22] border-x-[160px] sm:border-x-[210px] border-x-transparent z-20 transform-style-3d filter drop-shadow-md"
      />

      {/* Wax Seal Button */}
      {!isOpen && (
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-gradient-to-br from-rose-600 via-rose-700 to-amber-600 border-2 border-amber-300 shadow-[0_0_25px_rgba(225,29,72,0.8)] flex items-center justify-center cursor-pointer"
        >
          <Heart className="w-7 h-7 text-white fill-white animate-pulse" />
        </motion.div>
      )}
    </div>
  );
};

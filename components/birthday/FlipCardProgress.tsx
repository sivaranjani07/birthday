"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface FlipCardProgressProps {
  count: number;
  total: number;
}

export const FlipCardProgress: React.FC<FlipCardProgressProps> = ({ count, total }) => {
  const percentage = (count / total) * 100;

  return (
    <div className="flex flex-col items-center max-w-xs mx-auto mb-10">
      <div className="flex items-center gap-2 mb-2 text-sm font-medium text-amber-200 tracking-wide">
        <Heart size={16} className="text-rose-500 fill-rose-500" />
        <span>
          {count} / {total} discovered ❤️
        </span>
      </div>

      <div className="w-full h-2.5 bg-rose-950/80 rounded-full overflow-hidden border border-rose-500/30 p-0.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-rose-600 via-amber-400 to-amber-200 rounded-full shadow-[0_0_12px_rgba(251,191,36,0.8)]"
        />
      </div>
    </div>
  );
};

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const CursorGlow: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Enable only for non-touch devices with fine pointers
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;
    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!enabled) return null;

  return (
    <motion.div
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isPointer ? 1.4 : 1,
      }}
      transition={{ type: "spring", damping: 28, stiffness: 350, mass: 0.2 }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-amber-300/40 pointer-events-none z-50 mix-blend-screen shadow-[0_0_20px_rgba(251,191,36,0.6)] bg-rose-500/10 backdrop-blur-[1px]"
    />
  );
};

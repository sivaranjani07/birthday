"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface HeartParticlesProps {
  trigger?: boolean;
}

export const HeartParticles: React.FC<HeartParticlesProps> = ({ trigger }) => {
  const [particles, setParticles] = useState<HeartParticle[]>([]);

  useEffect(() => {
    if (!trigger) return;

    const newParticles: HeartParticle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 160 - 80,
      y: Math.random() * 40 - 20,
      size: Math.random() * 16 + 12,
    }));

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
    }, 2000);

    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, y: p.y, x: p.x, scale: 0.5 }}
            animate={{
              opacity: 0,
              y: p.y - 120 - Math.random() * 40,
              x: p.x + (Math.random() * 60 - 30),
              scale: 1.2,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            style={{ fontSize: `${p.size}px` }}
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-rose-500 drop-shadow-[0_0_10px_rgba(225,29,72,0.8)]"
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

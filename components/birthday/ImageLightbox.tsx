"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";
import { MemoryItem } from "@/data/birthday";

interface ImageLightboxProps {
  item: MemoryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    if (item) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-rose-600 text-white transition-colors cursor-pointer z-50"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-rose-600 text-white transition-colors cursor-pointer z-50 hidden sm:flex"
            aria-label="Previous photo"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-rose-600 text-white transition-colors cursor-pointer z-50 hidden sm:flex"
            aria-label="Next photo"
          >
            <ChevronRight size={28} />
          </button>

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#120a18] border border-rose-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* Image Container */}
            <div className="relative w-full md:w-3/5 h-[350px] md:h-[520px] bg-black">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Content Sidebar */}
            <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between bg-gradient-to-b from-[#180a24] to-[#0d0514]">
              <div>
                <div className="flex items-center gap-3 text-xs text-amber-300 font-medium mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {item.date}
                  </span>
                  {item.location && (
                    <span className="flex items-center gap-1 text-rose-300/70">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl font-bold text-amber-100 mb-4">
                  {item.title}
                </h3>

                <p className="text-rose-100/80 text-sm md:text-base leading-relaxed font-light">
                  "{item.caption}"
                </p>
              </div>

              {/* Mobile Navigation Controls */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-rose-500/20 sm:hidden">
                <button
                  onClick={onPrev}
                  className="px-4 py-2 rounded-full bg-rose-900/50 text-rose-200 text-xs font-medium"
                >
                  ← Prev
                </button>
                <button
                  onClick={onNext}
                  className="px-4 py-2 rounded-full bg-rose-900/50 text-rose-200 text-xs font-medium"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

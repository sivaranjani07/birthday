"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2, Calendar } from "lucide-react";
import { MemoryItem } from "@/data/birthday";

interface MemoryCardProps {
  memory: MemoryItem;
  onClick: () => void;
  index: number;
}

export const MemoryCard: React.FC<MemoryCardProps> = ({ memory, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden glass-panel border border-rose-500/20 cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(225,29,72,0.4)] transition-all duration-300"
    >
      {/* Image Display */}
      <div className="relative w-full h-72 md:h-80 overflow-hidden bg-black">
        <Image
          src={memory.imageSrc}
          alt={memory.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0514] via-[#0d0514]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      </div>

      {/* Hover Icon Prompt */}
      <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-amber-300 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
        <Maximize2 size={16} />
      </div>

      {/* Bottom Content Caption */}
      <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col">
        <span className="flex items-center gap-1 text-xs text-amber-300 font-medium mb-1">
          <Calendar size={12} />
          {memory.date}
        </span>

        <h3 className="font-heading text-xl font-bold text-amber-100 group-hover:text-rose-200 transition-colors">
          {memory.title}
        </h3>

        <p className="text-xs md:text-sm text-rose-200/80 line-clamp-2 mt-1.5 font-light">
          {memory.caption}
        </p>
      </div>
    </motion.div>
  );
};

"use client";

import React, { useState } from "react";
import { MemoryCard } from "./MemoryCard";
import { ImageLightbox } from "./ImageLightbox";
import { birthdayData, MemoryItem } from "@/data/birthday";

export const MemoryGrid: React.FC = () => {
  const memories = birthdayData.memories;
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedMemoryIndex !== null) {
      setSelectedMemoryIndex((prev) => (prev === 0 ? memories.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = () => {
    if (selectedMemoryIndex !== null) {
      setSelectedMemoryIndex((prev) => (prev === memories.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {memories.map((memory, index) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
            index={index}
            onClick={() => setSelectedMemoryIndex(index)}
          />
        ))}
      </div>

      <ImageLightbox
        item={selectedMemoryIndex !== null ? memories[selectedMemoryIndex] : null}
        onClose={() => setSelectedMemoryIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
};

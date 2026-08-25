"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";

export const MusicToggle: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Try loading optional mp3 file
    const audio = new Audio("/music/birthday-song.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    return () => {
      audio.pause();
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const playSynthesizedMelody = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const notes = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
      let step = 0;

      synthIntervalRef.current = setInterval(() => {
        if (!audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = notes[step % notes.length];
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.2);
        step++;
      }, 1400);
    } catch {
      // Ignore synth errors silently
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If mp3 fails to play or doesn't exist, use synthesizer fallback
          playSynthesizedMelody();
          setIsPlaying(true);
        });
    }
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      onClick={toggleMusic}
      className={`fixed bottom-6 right-6 z-40 p-3.5 rounded-full glass-panel border border-rose-500/30 text-rose-200 shadow-[0_0_20px_rgba(225,29,72,0.4)] cursor-pointer hover:scale-110 transition-all duration-300 flex items-center justify-center ${
        isPlaying ? "border-amber-400 text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.6)]" : ""
      }`}
      aria-label="Toggle background music"
    >
      {isPlaying ? (
        <Music className="w-5 h-5 animate-spin" style={{ animationDuration: "6s" }} />
      ) : (
        <VolumeX className="w-5 h-5 opacity-70" />
      )}
    </motion.button>
  );
};

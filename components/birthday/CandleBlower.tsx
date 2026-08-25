"use client";

import React, { useState, useEffect, useRef } from "react";
import { GlowButton } from "../ui/GlowButton";
import { Mic, Sparkles, MicOff } from "lucide-react";

interface CandleBlowerProps {
  onBlowOut: () => void;
  disabled?: boolean;
}

export const CandleBlower: React.FC<CandleBlowerProps> = ({ onBlowOut, disabled = false }) => {
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const startMicListening = async () => {
    try {
      setMicError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      setListening(true);

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;

        // Threshold for wind/blow detection
        if (average > 45) {
          stopListening();
          onBlowOut();
          return;
        }

        animationFrameRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (err) {
      console.warn("Microphone access failed or denied:", err);
      setMicError("Microphone permission unavailable. Use the blow button below ✨");
      stopListening();
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
    }
    setListening(false);
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      {/* Microphone Interaction Button */}
      {!listening ? (
        <GlowButton
          onClick={startMicListening}
          disabled={disabled}
          variant="secondary"
          icon={<Mic className="w-5 h-5 text-amber-300" />}
        >
          Blow the candle 🎤
        </GlowButton>
      ) : (
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-rose-950/80 border border-amber-400/50 text-amber-200 text-sm font-medium animate-pulse shadow-[0_0_20px_rgba(251,191,36,0.4)]">
          <Mic className="w-5 h-5 text-rose-400 animate-bounce" />
          <span>Listening... Blow now into your mic! 🌬️</span>
        </div>
      )}

      {/* Manual Fallback Blow Button (Always available) */}
      <GlowButton
        onClick={() => {
          stopListening();
          onBlowOut();
        }}
        disabled={disabled}
        icon={<Sparkles className="w-5 h-5 text-amber-300" />}
      >
        Blow it out ✨
      </GlowButton>

      {micError && (
        <p className="text-xs text-rose-300/80 font-light flex items-center gap-1.5 mt-1">
          <MicOff size={14} className="text-rose-400" />
          {micError}
        </p>
      )}
    </div>
  );
};

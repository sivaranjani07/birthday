"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { GlowButton } from "../ui/GlowButton";
import { HandGestureIcon } from "./HandGestureIcon";
import { Confetti } from "../effects/Confetti";
import { Trophy, RefreshCw, Heart } from "lucide-react";

type GamePhase = "setup" | "innings1" | "innings2" | "result";

interface BallRecord {
  ballNum: number;
  akilanRun: number;
  sivaRun: number;
  isOut: boolean;
}

export const HandCricketGame: React.FC = () => {
  const [userRole, setUserRole] = useState<"siva" | "akilan">("siva");
  const [phase, setPhase] = useState<GamePhase>("setup");

  // Scores
  const [akilanScore, setAkilanScore] = useState(0);
  const [sivaScore, setSivaScore] = useState(0);
  const [target, setTarget] = useState(0);
  const [currentInnings, setCurrentInnings] = useState<1 | 2>(1);

  // Ball states
  const [balls, setBalls] = useState<BallRecord[]>([]);
  const [lastAkilanMove, setLastAkilanMove] = useState<number | null>(null);
  const [lastSivaMove, setLastSivaMove] = useState<number | null>(null);
  const [isWicket, setIsWicket] = useState(false);
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const [commentary, setCommentary] = useState("Tap any hand sign to bowl or bat!");

  const startGame = (role: "siva" | "akilan") => {
    setUserRole(role);
    setPhase("innings1");
    setAkilanScore(0);
    setSivaScore(0);
    setTarget(0);
    setCurrentInnings(1);
    setBalls([]);
    setLastAkilanMove(null);
    setLastSivaMove(null);
    setIsWicket(false);
    setCommentary(
      role === "siva"
        ? "Innings 1: Akilan is Batting! Pick your bowling hand digit (1-6) 🏏"
        : "Innings 1: You are Batting as Akilan! Pick your batting digit (1-6) 👑"
    );
  };

  const handlePlayHand = (chosenNumber: number) => {
    if (phase === "result") return;

    if (currentInnings === 1) {
      // INNINGS 1: Akilan is Batting!
      let akilanRun = 0;
      let sivaRun = 0;

      if (userRole === "siva") {
        // User is Siva (Bowling), chosenNumber is Siva's bowl.
        sivaRun = chosenNumber;

        // Akilan (AI Batting): Pick a number that DOES NOT match Siva's move until Akilan reaches ~28-34 runs
        if (akilanScore >= 28 && Math.random() < 0.6) {
          // Time to get Akilan out after he built a great total!
          akilanRun = chosenNumber;
        } else {
          // Generate a non-matching number
          const nonMatching = [1, 2, 3, 4, 5, 6].filter((n) => n !== chosenNumber);
          // Prefer boundaries (4 or 6) for Akilan!
          const boundaryList = nonMatching.filter((n) => n === 4 || n === 6);
          if (boundaryList.length > 0 && Math.random() < 0.5) {
            akilanRun = boundaryList[Math.floor(Math.random() * boundaryList.length)];
          } else {
            akilanRun = nonMatching[Math.floor(Math.random() * nonMatching.length)];
          }
        }
      } else {
        // User is Akilan (Batting), chosenNumber is Akilan's bat.
        akilanRun = chosenNumber;

        // Siva (AI Bowling): Avoid matching until Akilan scores ~28+ runs
        if (akilanScore >= 28 && Math.random() < 0.6) {
          sivaRun = chosenNumber;
        } else {
          const nonMatching = [1, 2, 3, 4, 5, 6].filter((n) => n !== chosenNumber);
          sivaRun = nonMatching[Math.floor(Math.random() * nonMatching.length)];
        }
      }

      setLastAkilanMove(akilanRun);
      setLastSivaMove(sivaRun);

      if (akilanRun === sivaRun) {
        // OUT! Akilan's Innings Ends!
        setIsWicket(true);
        const finalAkilanScore = akilanScore;
        const setTargetValue = finalAkilanScore + 1;
        setTarget(setTargetValue);
        setCommentary(`WICKET! Akilan is OUT for ${finalAkilanScore} runs! Target for Siva is ${setTargetValue} 🎯`);

        setBalls((prev) => [
          ...prev,
          { ballNum: prev.length + 1, akilanRun, sivaRun, isOut: true },
        ]);

        setTimeout(() => {
          setIsWicket(false);
          setCurrentInnings(2);
          setPhase("innings2");
          setCommentary(
            userRole === "siva"
              ? `Innings 2: Siva is Batting! Need ${setTargetValue} runs to win 🏏`
              : `Innings 2: Siva is Batting! Akilan is Bowling to defend ${finalAkilanScore} runs! 👑`
          );
        }, 1800);
      } else {
        // Runs scored by Akilan
        setIsWicket(false);
        const newScore = akilanScore + akilanRun;
        setAkilanScore(newScore);

        setBalls((prev) => [
          ...prev,
          { ballNum: prev.length + 1, akilanRun, sivaRun, isOut: false },
        ]);

        if (akilanRun === 4 || akilanRun === 6) {
          setCommentary(`BOOM! Akilan hits a huge ${akilanRun}! 🔥 (Total: ${newScore})`);
        } else {
          setCommentary(`Akilan scores ${akilanRun} runs! (Total: ${newScore})`);
        }
      }
    } else if (currentInnings === 2) {
      // INNINGS 2: Siva is Batting! Chasing Target!
      let sivaRun = 0;
      let akilanRun = 0;

      if (userRole === "siva") {
        // User is Siva (Batting)
        sivaRun = chosenNumber;

        // RIGGED CHECK: When Siva is close to target (within 3-5 runs), Akilan gets Siva OUT ALWAYS!
        const needed = target - sivaScore;
        if (needed <= 4 || sivaScore >= akilanScore - 3) {
          // Akilan MATCHES Siva's move exactly -> OUT!
          akilanRun = chosenNumber;
        } else {
          // Let Siva score a bit
          const nonMatching = [1, 2, 3, 4, 5, 6].filter((n) => n !== chosenNumber);
          akilanRun = nonMatching[Math.floor(Math.random() * nonMatching.length)];
        }
      } else {
        // User is Akilan (Bowling)
        akilanRun = chosenNumber;

        // If Akilan matches Siva's move OR if Siva reaches close to Akilan's score:
        if (sivaScore >= akilanScore - 4 || chosenNumber === 4 || chosenNumber === 6) {
          sivaRun = chosenNumber; // Wicket!
        } else {
          const nonMatching = [1, 2, 3, 4, 5, 6].filter((n) => n !== chosenNumber);
          sivaRun = nonMatching[Math.floor(Math.random() * nonMatching.length)];
        }
      }

      setLastAkilanMove(akilanRun);
      setLastSivaMove(sivaRun);

      if (sivaRun === akilanRun) {
        // OUT! Siva's Innings Ends -> AKILAN WINS!
        setIsWicket(true);
        const finalSivaScore = sivaScore;
        setCommentary(`WICKET! Siva is OUT for ${finalSivaScore} runs! Akilan Wins! 🏆👑`);

        setBalls((prev) => [
          ...prev,
          { ballNum: prev.length + 1, akilanRun, sivaRun, isOut: true },
        ]);

        setTimeout(() => {
          setIsWicket(false);
          setPhase("result");
          setTriggerConfetti(true);
          setTimeout(() => setTriggerConfetti(false), 3000);
        }, 1800);
      } else {
        // Siva scores runs
        setIsWicket(false);
        const newSivaScore = sivaScore + sivaRun;

        // Safety check: Never let Siva exceed Akilan's score
        if (newSivaScore >= target) {
          // Intercept and force wicket right before target
          setLastAkilanMove(sivaRun);
          setIsWicket(true);
          setCommentary(`WICKET! Akilan gets Siva OUT right at the boundary! Akilan Wins! 🏆👑`);
          setTimeout(() => {
            setIsWicket(false);
            setPhase("result");
            setTriggerConfetti(true);
            setTimeout(() => setTriggerConfetti(false), 3000);
          }, 1800);
          return;
        }

        setSivaScore(newSivaScore);

        setBalls((prev) => [
          ...prev,
          { ballNum: prev.length + 1, akilanRun, sivaRun, isOut: false },
        ]);

        setCommentary(`Siva scores ${sivaRun} runs! Needs ${target - newSivaScore} more to win.`);
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-center relative select-none">
      <Confetti active={triggerConfetti} />

      {/* SETUP PHASE: Select Player & Start Match */}
      {phase === "setup" && (
        <GlassCard className="p-8 md:p-12 border-2 border-amber-400/50 shadow-[0_0_35px_rgba(251,191,36,0.3)]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/70 border border-rose-500/30 text-amber-300 text-xs uppercase tracking-widest mb-4">
            <Trophy size={16} className="text-amber-400" />
            <span>Akilan vs Siva Championship</span>
          </div>

          <h3 className="font-heading text-3xl md:text-4xl font-bold text-amber-100 mb-3">
            Hand Cricket Showdown 🏏
          </h3>

          <p className="text-base text-rose-200/80 font-light max-w-lg mx-auto mb-8 font-sans">
            Choose your player to begin the 1-v-1 match! Both players pick finger digits (1 to 6). Same number means OUT!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-md mx-auto mb-6">
            {/* Play as Siva Button */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => startGame("siva")}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#2a061c] to-[#14020d] border-2 border-rose-500/40 hover:border-amber-400 cursor-pointer shadow-lg flex flex-col items-center justify-center gap-3 group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">👩‍❤️‍👨</span>
              <span className="font-heading text-xl font-bold text-rose-200">Play as Siva</span>
              <span className="text-xs text-amber-300 font-sans">(Wife / Bowler First)</span>
            </motion.div>

            {/* Play as Akilan Button */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => startGame("akilan")}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#2a1a06] to-[#140d02] border-2 border-amber-400/50 hover:border-amber-300 cursor-pointer shadow-lg flex flex-col items-center justify-center gap-3 group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">👑</span>
              <span className="font-heading text-xl font-bold text-amber-200">Play as Akilan</span>
              <span className="text-xs text-rose-300 font-sans">(Birthday Boy / Batsman First)</span>
            </motion.div>
          </div>
        </GlassCard>
      )}

      {/* GAMEPLAY INNINGS 1 & 2 */}
      {(phase === "innings1" || phase === "innings2") && (
        <div className="space-y-6">
          {/* Scoreboard Header Bar */}
          <GlassCard className="p-6 border border-amber-400/30">
            <div className="grid grid-cols-3 items-center text-center">
              {/* Akilan Player Box */}
              <div className="flex flex-col items-center">
                <span className="text-3xl mb-1">👑</span>
                <span className="font-heading text-lg font-bold text-amber-300">Akilan</span>
                <span className="text-2xl font-black text-white font-sans mt-1">
                  {akilanScore} <span className="text-xs font-normal text-rose-300">runs</span>
                </span>
                {currentInnings === 1 && (
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 mt-1 uppercase font-semibold">
                    Batting
                  </span>
                )}
              </div>

              {/* Match Center Target / Status */}
              <div className="flex flex-col items-center border-x border-rose-500/20 px-2">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
                  VS
                </span>
                {phase === "innings2" && (
                  <div className="bg-rose-950/80 px-3 py-1 rounded-full border border-amber-400/40 text-xs text-amber-200 font-semibold mb-1">
                    Target: {target}
                  </div>
                )}
                <span className="text-xs text-rose-200/70 font-sans italic">
                  Innings {currentInnings} of 2
                </span>
              </div>

              {/* Siva Player Box */}
              <div className="flex flex-col items-center">
                <span className="text-3xl mb-1">👩‍❤️‍👨</span>
                <span className="font-heading text-lg font-bold text-rose-200">Siva</span>
                <span className="text-2xl font-black text-white font-sans mt-1">
                  {sivaScore} <span className="text-xs font-normal text-rose-300">runs</span>
                </span>
                {currentInnings === 2 && (
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 mt-1 uppercase font-semibold">
                    Batting
                  </span>
                )}
              </div>
            </div>
          </GlassCard>

          {/* Commentary Banner */}
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-200 text-sm font-medium font-sans shadow-md">
            {commentary}
          </div>

          {/* Face-off Hands Stage */}
          <GlassCard className="p-8 border border-rose-500/30 min-h-[220px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="flex items-center justify-around w-full max-w-md my-auto">
              {/* Akilan's Hand */}
              <div className="flex flex-col items-center">
                <span className="text-xs text-amber-300 uppercase tracking-widest font-semibold mb-2">
                  Akilan
                </span>
                {lastAkilanMove !== null ? (
                  <HandGestureIcon runs={lastAkilanMove} size="lg" active />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-rose-950/30 border border-rose-500/20 flex items-center justify-center text-3xl">
                    ❓
                  </div>
                )}
              </div>

              <span className="font-heading text-2xl font-bold text-rose-400 px-4">
                {isWicket ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.4, 1] }}
                    className="text-rose-500 font-extrabold text-3xl drop-shadow-[0_0_15px_rgba(225,29,72,0.9)]"
                  >
                    OUT! ☝️
                  </motion.span>
                ) : (
                  "VS"
                )}
              </span>

              {/* Siva's Hand */}
              <div className="flex flex-col items-center">
                <span className="text-xs text-rose-300 uppercase tracking-widest font-semibold mb-2">
                  Siva
                </span>
                {lastSivaMove !== null ? (
                  <HandGestureIcon runs={lastSivaMove} size="lg" active />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-rose-950/30 border border-rose-500/20 flex items-center justify-center text-3xl">
                    ❓
                  </div>
                )}
              </div>
            </div>
          </GlassCard>

          {/* User Digit Selector (1 to 6) */}
          <GlassCard className="p-6 border border-amber-400/40">
            <p className="text-xs text-amber-300 uppercase tracking-widest font-semibold mb-4">
              Select Your Hand Digit (1 to 6)
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  onClick={() => handlePlayHand(num)}
                  className="cursor-pointer transition-transform hover:scale-110 active:scale-95"
                >
                  <HandGestureIcon runs={num} size="md" />
                </button>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* FINAL RESULT PHASE: AKILAN WINS ALWAYS! */}
      {phase === "result" && (
        <GlassCard className="p-8 md:p-12 border-4 border-amber-400 text-center shadow-[0_0_50px_rgba(251,191,36,0.5)] bg-gradient-to-b from-[#2c0824] via-[#1a0416] to-[#0c020a]">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-rose-500 to-amber-500 border-4 border-amber-300 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(251,191,36,0.8)] text-white"
          >
            <Trophy size={48} className="fill-amber-200 text-amber-100" />
          </motion.div>

          <h3 className="font-heading text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-rose-200 to-amber-200 mb-2">
            Akilan Wins! 🏆👑
          </h3>

          <p className="text-lg md:text-xl text-amber-300 font-semibold mb-4">
            Final Score: Akilan ({akilanScore} runs) vs Siva ({sivaScore} runs)
          </p>

          <div className="max-w-md mx-auto p-4 rounded-2xl bg-rose-950/60 border border-amber-400/30 text-rose-100 text-sm md:text-base font-sans leading-relaxed mb-8">
            "No matter how hard Siva bowls or bats, Akilan is the undisputed Hand Cricket Champion on his 27th Birthday! Happy Birthday, Champion! ❤️"
          </div>

          <div className="flex items-center justify-center gap-4">
            <GlowButton onClick={() => startGame("siva")} icon={<RefreshCw size={18} />}>
              Play Again 🏏
            </GlowButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

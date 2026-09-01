"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "story", label: "Story" },
  { id: "memories", label: "Memories" },
  { id: "cricket", label: "Hand Cricket" },
  { id: "cards", label: "Cards" },
  { id: "quiz", label: "Quiz" },
  { id: "letter", label: "Letter" },
  { id: "chapter27", label: "Chapter 27" },
  { id: "cake", label: "Cake" },
];

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Floating Navigation */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-40 hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full glass-panel shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-rose-500/25"
      >
        <span className="flex items-center gap-1.5 px-3 py-1 text-rose-300 font-heading text-sm font-semibold border-r border-rose-500/20 mr-1">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
          27th
        </span>

        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? "text-amber-200" : "text-rose-200/70 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-rose-900/70 to-burgundy/80 border border-amber-400/40 rounded-full shadow-[0_0_12px_rgba(251,191,36,0.3)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile Floating Toggle Button */}
      <div className="fixed top-4 right-4 z-40 lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-3 rounded-full glass-panel text-rose-200 border border-rose-500/30 shadow-lg cursor-pointer flex items-center justify-center"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-40 lg:hidden p-5 rounded-2xl glass-panel border border-rose-500/30 shadow-2xl flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  activeSection === item.id
                    ? "bg-rose-900/60 text-amber-200 border border-amber-400/30"
                    : "text-rose-200/80 hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

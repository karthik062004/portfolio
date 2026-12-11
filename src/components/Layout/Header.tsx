"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = navLinks.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: link.href, top: Math.abs(rect.top - 140) };
      });

      if (window.scrollY < 160) {
        setActiveSection("#home");
        return;
      }

      const nearest = offsets.reduce((min, item) => (item.top < min.top ? item : min), offsets[0]);
      if (nearest) setActiveSection(nearest.href);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const triggerCommandPalette = () => {
    const event = new KeyboardEvent("keydown", {
      key: "k",
      ctrlKey: true,
      bubbles: true,
    });
    window.dispatchEvent(event);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto pointer-events-auto transition-all duration-300 rounded-2xl border ${
          scrolled
            ? "bg-[#09090d] border-zinc-800/90 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] px-4 sm:px-6 py-2.5"
            : "bg-[#07070b]/95 border-zinc-800/60 px-4 sm:px-6 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2.5 font-semibold text-sm tracking-tight text-zinc-100 hover:text-white transition-colors hoverable shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <Terminal className="w-3.5 h-3.5 text-neon-green" />
            </span>
            <span className="font-mono tracking-tight">karthik.dev</span>
          </a>

          {/* Desktop Navigation Pill Links */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-950/90 border border-zinc-800/80 rounded-xl p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hoverable ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="headerActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-zinc-800/90 border border-zinc-700/70 -z-10"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Actions: Desktop Ctrl+K + Mobile Drawer Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={triggerCommandPalette}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all cursor-pointer hoverable"
              title="Open Command Palette (Ctrl + K)"
            >
              <Command className="w-3.5 h-3.5 text-electric-blue" />
              <span className="text-[11px]">⌘K</span>
            </button>

            <button
              onClick={triggerCommandPalette}
              className="p-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100 transition-all flex items-center justify-center cursor-pointer hoverable md:hidden"
              title="Command Menu"
            >
              <Command className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100 transition-all flex items-center justify-center cursor-pointer hoverable md:hidden"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-3 pt-3 border-t border-zinc-800/80 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-2 pb-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-mono border transition-colors ${
                        isActive
                          ? "bg-zinc-900 border-electric-blue/40 text-white font-semibold"
                          : "bg-zinc-950 border-zinc-800/80 text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

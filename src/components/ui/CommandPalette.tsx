"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Cpu,
  FolderCode,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Terminal,
} from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";

interface SearchItem {
  id: string;
  title: string;
  category: "navigation" | "social" | "action";
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const navigationItems: SearchItem[] = [
    {
      id: "nav-home",
      title: "Go to Home",
      category: "navigation",
      icon: Terminal,
      shortcut: "G H",
      action: () => {
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-about",
      title: "Go to About",
      category: "navigation",
      icon: User,
      shortcut: "G A",
      action: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-skills",
      title: "Go to Skills",
      category: "navigation",
      icon: Cpu,
      shortcut: "G S",
      action: () => {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-projects",
      title: "Go to Projects",
      category: "navigation",
      icon: FolderCode,
      shortcut: "G P",
      action: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-experience",
      title: "Go to Experience",
      category: "navigation",
      icon: Briefcase,
      shortcut: "G E",
      action: () => {
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-certifications",
      title: "Go to Certifications",
      category: "navigation",
      icon: Award,
      shortcut: "G C",
      action: () => {
        document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
    {
      id: "nav-contact",
      title: "Go to Contact & Socials",
      category: "navigation",
      icon: Mail,
      shortcut: "G T",
      action: () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    },
  ];

  const socialItems: SearchItem[] = [
    {
      id: "social-github",
      title: "Open GitHub Profile",
      category: "social",
      icon: Github,
      shortcut: "↗ Github",
      action: () => {
        window.open("https://github.com/karthik062004", "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "social-linkedin",
      title: "Open LinkedIn Profile",
      category: "social",
      icon: Linkedin,
      shortcut: "↗ LinkedIn",
      action: () => {
        window.open("https://linkedin.com/in/karthik062004", "_blank");
        setIsOpen(false);
      },
    },
  ];

  const actionItems: SearchItem[] = [
    {
      id: "action-resume",
      title: "Download Resume",
      category: "action",
      icon: GraduationCap,
      shortcut: "↓ PDF",
      action: () => {
        window.open("https://github.com/karthik062004/resumebuilder", "_blank");
        setIsOpen(false);
      },
    },
  ];

  const allItems = [...navigationItems, ...socialItems, ...actionItems];

  const filteredItems = allItems.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }

      // Close on Escape
      if (e.key === "Escape") {
        setIsOpen(false);
      }

      if (!isOpen) return;

      // Handle Arrow keys and Enter
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === filteredItems.length - 1 ? 0 : prev + 1
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === 0 ? filteredItems.length - 1 : prev - 1
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[activeIndex]) {
          filteredItems[activeIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, filteredItems]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setActiveIndex(0);
      setSearch("");
    }
  }, [isOpen]);

  // Adjust scroll position when navigating with arrow keys
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[activeIndex] as HTMLElement;
      if (activeEl) {
        const container = listRef.current;
        const topDiff = activeEl.offsetTop - container.scrollTop;
        const bottomDiff =
          container.scrollTop +
          container.clientHeight -
          (activeEl.offsetTop + activeEl.clientHeight);

        if (topDiff < 0) {
          container.scrollTop = activeEl.offsetTop;
        } else if (bottomDiff < 0) {
          container.scrollTop =
            activeEl.offsetTop + activeEl.clientHeight - container.clientHeight;
        }
      }
    }
  }, [activeIndex]);

  return (
    <>
      {/* Visual floating hint button at bottom right */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 px-3 py-1.5 rounded-full glass-panel text-xs text-zinc-400 hover:text-zinc-100 flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/10 cursor-pointer hidden md:flex"
      >
        <span className="flex items-center gap-1 border-r border-zinc-700 pr-2">
          <span className="px-1 py-0.5 rounded bg-zinc-800 text-[10px]">Ctrl</span>
          <span>+</span>
          <span className="px-1 py-0.5 rounded bg-zinc-800 text-[10px]">K</span>
        </span>
        <span>Search Commands</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />

            {/* Dialog Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="relative w-full max-w-xl mx-4 rounded-xl border border-zinc-800 bg-[#0a0a0c] shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Search input header */}
              <div className="relative border-b border-zinc-850 p-4 flex items-center gap-3">
                <Search className="w-5 h-5 text-zinc-500" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search commands, sections, links..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-0 outline-none text-zinc-100 placeholder-zinc-500 text-sm"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-zinc-500 border border-zinc-800 rounded px-1.5 py-0.5"
                >
                  ESC
                </button>
              </div>

              {/* Items List */}
              <div
                ref={listRef}
                className="max-h-[320px] overflow-y-auto p-2 space-y-1"
              >
                {filteredItems.length === 0 ? (
                  <div className="p-4 text-center text-xs text-zinc-500">
                    No results found for "{search}"
                  </div>
                ) : (
                  filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={item.id}
                        onClick={item.action}
                        className={`flex items-center justify-between p-3 rounded-lg text-xs cursor-pointer transition-all ${
                          isActive
                            ? "bg-zinc-800/80 text-zinc-100 border-l-2 border-electric-blue pl-2"
                            : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? "text-electric-blue" : "text-zinc-500"}`} />
                          <span>{item.title}</span>
                        </div>
                        {item.shortcut && (
                          <span className="text-[10px] text-zinc-500 font-mono bg-zinc-950 border border-zinc-800 rounded px-1.5 py-0.5">
                            {item.shortcut}
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer navigation guide */}
              <div className="p-3 border-t border-zinc-850 bg-zinc-950 flex items-center justify-between text-[10px] text-zinc-500">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                </div>
                <span>Karthik K K Portfolio Menu</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

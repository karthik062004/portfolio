"use client";

import { ArrowUp, Terminal, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-[#050507] py-10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex flex-wrap items-center justify-center gap-2 text-zinc-500 text-xs font-mono">
          <Terminal className="w-3.5 h-3.5 text-neon-green" />
          <span>Built by</span>
          <span className="text-zinc-200 font-semibold">Karthik K K</span>
          <span>•</span>
          <span>© {currentYear}</span>
        </div>

        {/* Quick Nav & Socials */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/karthik062004"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-xl border border-zinc-800 bg-[#09090d] text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/karthik-k-k20/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-xl border border-zinc-800 bg-[#09090d] text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:karthikgowda8025@gmail.com"
            className="w-9 h-9 rounded-xl border border-zinc-800 bg-[#09090d] text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Scroll back to top */}
        <button
          onClick={scrollToTop}
          className="group px-3.5 py-2 rounded-xl border border-zinc-800 bg-[#09090d] text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center gap-2 text-xs font-mono cursor-pointer hoverable"
          title="Scroll to Top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-electric-blue" />
        </button>
      </div>
    </footer>
  );
}

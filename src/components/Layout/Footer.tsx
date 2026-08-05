"use client";

import { ArrowUp, Terminal, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 bg-[#050505] py-12 relative overflow-hidden">
      {/* Decorative gradient glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-2 text-zinc-500 text-xs">
          <Terminal className="w-3.5 h-3.5 text-neon-green" />
          <span>Designed & Developed by</span>
          <span className="text-zinc-300 font-medium">Karthik K K</span>
          <span>© {currentYear}</span>
        </div>

        {/* Social Quick Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/karthik062004"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/karthik-k-k20/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:karthikgowda8025@gmail.com"
            className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center hoverable"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Scroll back to top */}
        <button
          onClick={scrollToTop}
          className="group w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:text-zinc-100 hover:border-zinc-700 transition-all flex items-center justify-center cursor-pointer hoverable"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}

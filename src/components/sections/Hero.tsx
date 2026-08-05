"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Download, Terminal, Shield, Brain } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Full Stack Developer",
    "Cybersecurity Enthusiast",
    "Machine Learning Explorer",
    "Python Developer",
  ];

  const typingSpeed = 80;
  const deletingSpeed = 40;
  const delayBetweenRoles = 1500;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullRole = roles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentFullRole.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentFullRole.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === currentFullRole) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenRoles);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden mesh-gradient"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content Side */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/30 text-xs text-zinc-400 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span>Open for collaborations</span>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-zinc-400 font-mono text-sm tracking-wider"
            >
              Hello, I'm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-white"
            >
              Karthik K K
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-8 md:h-10 flex items-center"
            >
              <span className="text-xl md:text-2xl font-mono bg-gradient-to-r from-neon-green via-electric-blue to-purple bg-clip-text text-transparent font-semibold">
                {text}
              </span>
              <span className="w-1.5 h-6 md:h-8 bg-electric-blue ml-1.5 animate-pulse" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-sm md:text-base text-zinc-400 max-w-lg leading-relaxed"
          >
            MCA student and full-stack developer bridging the gap between web architecture, machine learning systems, and secure application environments.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="px-6 py-3 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm flex items-center justify-center gap-2 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all hoverable"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            
            <a
              href="/Karthik_KK_Resume.docx"
              download="Karthik_KK_Resume.docx"
              className="px-6 py-3 rounded-lg border border-zinc-800 bg-zinc-950/60 text-zinc-300 font-medium text-sm flex items-center justify-center gap-2 hover:text-white hover:border-zinc-700 hover:bg-zinc-900/20 transition-all hoverable"
            >
              <Download className="w-4 h-4 text-electric-blue" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-5 pt-4"
          >
            <a
              href="https://github.com/karthik062004"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors hoverable"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/karthik-k-k20/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors hoverable"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:karthikgowda8025@gmail.com"
              className="text-zinc-500 hover:text-white transition-colors hoverable"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Coding Animation Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 relative"
        >
          {/* Card background shadow */}
          <div className="absolute inset-0 bg-gradient-to-r from-neon-green/10 via-electric-blue/15 to-purple/10 blur-3xl opacity-60 rounded-xl" />

          {/* Code Editor Window */}
          <div className="relative glass-card rounded-xl border border-zinc-800 bg-zinc-950/80 shadow-2xl overflow-hidden font-mono text-xs">
            {/* Header / Window buttons */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 bg-zinc-900/30">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] text-zinc-500 select-none flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-zinc-600" />
                portfolio.py
              </span>
            </div>

            {/* Code Content */}
            <div className="p-5 space-y-2.5 overflow-x-auto text-[11px] leading-normal text-zinc-400 select-none">
              <div>
                <span className="text-purple">import</span>{" "}
                <span className="text-zinc-200">developer</span>,{" "}
                <span className="text-zinc-200">security</span>,{" "}
                <span className="text-zinc-200">ml</span>
              </div>
              
              <div>
                <span className="text-purple">class</span>{" "}
                <span className="text-electric-blue">Karthik</span>:
              </div>
              
              <div className="pl-4">
                <span className="text-purple">def</span>{" "}
                <span className="text-yellow-400">__init__</span>(
                <span className="text-zinc-300">self</span>):
              </div>
              
              <div className="pl-8">
                <span className="text-zinc-300">self</span>.name ={" "}
                <span className="text-neon-green">"Karthik K K"</span>
              </div>
              
              <div className="pl-8">
                <span className="text-zinc-300">self</span>.education ={" "}
                <span className="text-neon-green">"MCA Student"</span>
              </div>
              
              <div className="pl-8">
                <span className="text-zinc-300">self</span>.skills = [
              </div>
              
              <div className="pl-12 text-zinc-300">
                <span className="text-neon-green">"Full Stack Development"</span>,
              </div>
              
              <div className="pl-12 text-zinc-300">
                <span className="text-neon-green">"VAPT / Ethical Hacking"</span>,
              </div>
              
              <div className="pl-12 text-zinc-300">
                <span className="text-neon-green">"Machine Learning Models"</span>
              </div>
              
              <div className="pl-8">]</div>

              <div className="pl-4">
                <span className="text-purple">def</span>{" "}
                <span className="text-yellow-400">explore</span>(
                <span className="text-zinc-300">self</span>):
              </div>

              <div className="pl-8 text-zinc-500">
                # Continuous development & OSINT checks
              </div>

              <div className="pl-8">
                <span className="text-purple">while</span>{" "}
                <span className="text-zinc-200">True</span>:
              </div>

              <div className="pl-12">
                <span className="text-zinc-300">self</span>.learn_new_tech()
              </div>

              <div className="pl-12">
                <span className="text-zinc-300">self</span>.audit_security()
              </div>
            </div>
            
            {/* Terminal bar at bottom */}
            <div className="border-t border-zinc-900 bg-zinc-900/10 p-3 flex items-center justify-between text-[10px] text-zinc-500 select-none">
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Shield className="w-3.5 h-3.5 text-neon-green" />
                VAPT Status: SECURE
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Brain className="w-3.5 h-3.5 text-purple" />
                ML Loss: 0.014
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Shield, Layout, Brain, Sparkles, Terminal, Code } from "lucide-react";
import Card3D from "../ui/Card3D";

export default function About() {
  const [isGrayscale, setIsGrayscale] = useState(true);
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Decorative vertical light beam */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neon-green">
            <span>01 //</span>
            <span>WHO I AM</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-green to-electric-blue" />
        </div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Box 1: Developer Photo (1 column) */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div 
                onClick={() => setIsGrayscale(!isGrayscale)}
                className="glass-card rounded-xl border border-zinc-800 h-full min-h-[340px] md:min-h-[360px] overflow-hidden relative group cursor-pointer flex flex-col"
              >
                <img
                  src="/profile.jpg"
                  alt="Karthik K K"
                  className={`w-full h-full object-cover object-top transition-all duration-700 ease-out flex-1 ${
                    isGrayscale 
                      ? "grayscale contrast-125 brightness-90 md:group-hover:grayscale-0 md:group-hover:contrast-100" 
                      : "grayscale-0 contrast-100"
                  }`}
                />
                <div className="absolute inset-0 border border-transparent group-hover:border-electric-blue/40 transition-colors duration-500 rounded-xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col justify-end pointer-events-none">
                  <span className="text-xs font-bold text-zinc-100 tracking-wide font-mono uppercase">Karthik K K</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Full Stack Engineer</span>
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 2: Large Main Bio (Takes 2 columns in desktop) */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card3D className="h-full">
              <div className="glass-card p-8 rounded-xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-850 text-neon-green">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">BIOGRAPHY</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-zinc-100">
                      Pursuing Excellence in Computer Applications & Engineering
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      I am an <strong>MCA Student</strong> and a passionate <strong>Full Stack Developer</strong> who loves building complete digital products. My goal is to build software that is not only highly performant and secure, but also presents an incredibly rich and engaging user experience.
                    </p>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      I specialize in backend systems, APIs, ethical hacking protocols, and ML pipelines, while holding a deep appreciation for top-tier frontend aesthetics. I am always learning new technologies to tackle complex computing problems.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between">
                  <span className="text-xs text-zinc-500 font-mono">Location: Virajpet, Karnataka</span>
                  <span className="text-xs text-neon-green font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
                    Active Learning Mode
                  </span>
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 3: Cybersecurity (1 column) */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-8 rounded-xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient from-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-850 text-purple">
                      <Shield className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">SECURITY AUDIT</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-zinc-100">Cybersecurity Enthusiast</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Deeply fascinated by threat vectors and mitigation. Specialized in:
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono">
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> VAPT (Vulnerability & Penetration Testing)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> OSINT (Open Source Intelligence)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> Ethical Hacking & OWASP Top 10
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>Securing systems daily</span>
                  <Terminal className="w-3.5 h-3.5" />
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 4: Web Engineering (1 column) */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-8 rounded-xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-850 text-electric-blue">
                      <Layout className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">FULL STACK</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-zinc-100">Full Stack Engineer</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Bridging interactive interfaces with backend APIs.
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono">
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> React, Next.js, Framer Motion
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> Python, Flask, FastAPI
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> SQLite, MySQL, REST APIs
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>Deploying on Vercel</span>
                  <Code className="w-3.5 h-3.5" />
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 5: ML & AI (1 column) */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-8 rounded-xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-850 text-neon-green">
                      <Brain className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">AI PIPELINES</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-zinc-100">Machine Learning & AI</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Building predictive analytics, intelligence pipelines, and automation tools using modern frameworks.
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono font-medium">
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> TensorFlow, Scikit-Learn
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> Pandas, NumPy, NLTK
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> Classification, Regression, XAI
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>Data-driven solutions</span>
                  <span>Model Status: Trained</span>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

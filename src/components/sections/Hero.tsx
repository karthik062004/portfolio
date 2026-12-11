"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Download, Terminal, Shield, Brain, Cloud } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";

type ConsoleTab = "profile" | "cloud" | "security";

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<ConsoleTab>("profile");

  const roles = [
    "Full Stack Engineer",
    "AWS Cloud Architect",
    "VAPT & Security Analyst",
    "AI & ML Developer",
  ];

  const typingSpeed = 75;
  const deletingSpeed = 40;
  const delayBetweenRoles = 1600;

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

  const stats = [
    { label: "Projects Built", value: "14+", accent: "text-electric-blue" },
    { label: "Internships", value: "02", accent: "text-neon-green" },
    { label: "Certifications", value: "20+", accent: "text-purple" },
    { label: "MCA CGPA", value: "8.5", accent: "text-zinc-100" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 relative overflow-hidden mesh-gradient"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Content Side */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#0a0a0f] text-[11px] font-mono text-zinc-300 w-fit"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green" />
            </span>
            <span>OPEN FOR SDE, CLOUD &amp; SECURITY ROLES</span>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-zinc-500 font-mono text-xs sm:text-sm tracking-[0.2em] uppercase"
            >
              00 // Engineer • Builder • Defender
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-white leading-[1.05]"
            >
              Karthik{" "}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                K K
              </span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="h-8 md:h-10 flex items-center"
            >
              <span className="text-lg sm:text-xl md:text-2xl font-mono bg-gradient-to-r from-neon-green via-electric-blue to-purple bg-clip-text text-transparent font-semibold">
                {text}
              </span>
              <span className="w-2 h-5 md:h-7 bg-electric-blue ml-1.5 animate-pulse rounded-xs" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed"
          >
            MCA student and full-stack developer building resilient cloud architectures on AWS, offline Android utilities, AI/ML pipelines, and OWASP-hardened security systems.
          </motion.p>

          {/* Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-zinc-800/90 bg-[#09090d] px-3.5 py-2.5 flex flex-col justify-between"
              >
                <span className={`text-lg sm:text-xl font-bold font-mono tracking-tight ${stat.accent}`}>
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3.5 pt-2"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="px-6 py-3.5 rounded-xl bg-zinc-100 text-zinc-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.18)] transition-all hoverable"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/Karthik_KK_Resume.pdf"
              download="Karthik_KK_Resume.pdf"
              className="px-6 py-3.5 rounded-xl border border-zinc-800 bg-[#0a0a0f] text-zinc-200 font-medium text-sm flex items-center justify-center gap-2 hover:text-white hover:border-electric-blue/50 hover:bg-zinc-900 transition-all hoverable"
            >
              <Download className="w-4 h-4 text-electric-blue" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            className="flex items-center gap-3 pt-2"
          >
            <a
              href="https://github.com/karthik062004"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg border border-zinc-800/80 bg-[#09090d] text-zinc-400 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2 text-xs font-mono hoverable"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/karthik-k-k20/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg border border-zinc-800/80 bg-[#09090d] text-zinc-400 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2 text-xs font-mono hoverable"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4 text-electric-blue" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:karthikgowda8025@gmail.com"
              className="px-3.5 py-2 rounded-lg border border-zinc-800/80 bg-[#09090d] text-zinc-400 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2 text-xs font-mono hoverable"
              title="Email"
            >
              <Mail className="w-4 h-4 text-neon-green" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Interactive Multi-Tab Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative glass-card rounded-2xl border border-zinc-800 overflow-hidden font-mono text-xs">
            {/* Top gradient accent rule */}
            <div className="h-[2px] w-full bg-gradient-to-r from-neon-green via-electric-blue to-purple" />

            {/* Window Controls & File Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-zinc-800/80 bg-[#07070b]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>

              <div className="flex items-center gap-1 bg-zinc-950 border border-zinc-800 rounded-lg p-0.5 text-[10px]">
                {[
                  { id: "profile", label: "profile.py" },
                  { id: "cloud", label: "aws.yml" },
                  { id: "security", label: "audit.sh" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveConsoleTab(tab.id as ConsoleTab)}
                    className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                      activeConsoleTab === tab.id
                        ? "bg-zinc-800 text-white font-semibold"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Code Content */}
            <div className="p-5 min-h-[300px] space-y-2 overflow-x-auto text-[11px] leading-relaxed text-zinc-400 select-none bg-[#09090e]">
              {activeConsoleTab === "profile" && (
                <>
                  <div>
                    <span className="text-purple">class</span>{" "}
                    <span className="text-electric-blue">KarthikKK</span>:
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">degree</span> ={" "}
                    <span className="text-neon-green">"MCA (8.5 CGPA)"</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">focus</span> = [
                  </div>
                  <div className="pl-8">
                    <span className="text-neon-green">"Full Stack (Next.js / FastAPI)"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-neon-green">"AWS Cloud &amp; Serverless CDK"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-neon-green">"VAPT &amp; OWASP AppSec"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-neon-green">"Android (Kotlin / Compose)"</span>
                  </div>
                  <div className="pl-4">]</div>
                  <div className="pt-2 pl-4">
                    <span className="text-purple">def</span>{" "}
                    <span className="text-yellow-400">ship_systems</span>(
                    <span className="text-zinc-300">self</span>):
                  </div>
                  <div className="pl-8 text-zinc-500"># 14+ production &amp; research builds</div>
                  <div className="pl-8">
                    <span className="text-purple">return</span>{" "}
                    <span className="text-electric-blue">"secure + scalable"</span>
                  </div>
                </>
              )}

              {activeConsoleTab === "cloud" && (
                <>
                  <div className="text-zinc-500"># AWS Virtual Internship • Internship Studio</div>
                  <div>
                    <span className="text-electric-blue">infrastructure</span>:
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">network</span>:{" "}
                    <span className="text-neon-green">"Custom VPC + Restricted SSH IP"</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">compute</span>:{" "}
                    <span className="text-neon-green">"EC2 Ubuntu / AWS Lambda"</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">storage</span>:{" "}
                    <span className="text-neon-green">"S3 Log Sync + EBS Backups"</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">alerts</span>:{" "}
                    <span className="text-neon-green">"CloudWatch + SNS (CPU &gt; 70%)"</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-electric-blue">serverless_stack</span>:
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">services</span>:{" "}
                    <span className="text-purple">13 AWS Services (CDK IaC)</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-300">cert</span>:{" "}
                    <span className="text-neon-green">"Oracle Cloud AI Associate 2025"</span>
                  </div>
                </>
              )}

              {activeConsoleTab === "security" && (
                <>
                  <div className="text-zinc-500">#!/bin/bash — Hackveil VAPT Audit Summary</div>
                  <div>
                    <span className="text-purple">$</span>{" "}
                    <span className="text-zinc-200">vapt-audit --target web-apps --std owasp10</span>
                  </div>
                  <div className="text-neon-green">[✓] 12+ high-risk vulnerability classes patched</div>
                  <div className="text-neon-green">[✓] 15+ threat vectors analyzed</div>
                  <div className="text-neon-green">[✓] 8 network setups hardened</div>
                  <div className="pt-2">
                    <span className="text-purple">$</span>{" "}
                    <span className="text-zinc-200">python nmap_ml_analyzer/infer.py scan.xml</span>
                  </div>
                  <div className="text-electric-blue">[ML] IsolationForest + RandomForest active</div>
                  <div className="text-electric-blue">[OSINT] DorkMaster: 1,000+ query vectors</div>
                </>
              )}
            </div>

            {/* Bottom Telemetry Bar */}
            <div className="border-t border-zinc-800/80 bg-[#07070b] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400 select-none">
              <span className="flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-electric-blue" />
                AWS Cloud
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-neon-green" />
                OWASP VAPT
              </span>
              <span className="flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-purple" />
                98.7% ML Acc
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

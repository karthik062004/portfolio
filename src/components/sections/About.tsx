"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Shield, Layout, Brain, Sparkles, Terminal, Cloud, MapPin } from "lucide-react";
import Card3D from "../ui/Card3D";

export default function About() {
  const [isGrayscale, setIsGrayscale] = useState(true);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 110, damping: 18 } },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-neon-green tracking-widest uppercase">
            <span>01 //</span>
            <span>Identity &amp; Focus</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              About Me
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              Engineering across Full Stack, AWS Cloud, AppSec &amp; Applied AI
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-neon-green via-electric-blue to-transparent" />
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
                className="glass-card rounded-2xl border border-zinc-800 h-full min-h-[340px] md:min-h-[360px] overflow-hidden relative group cursor-pointer flex flex-col"
              >
                <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-[#07070b]/95 border border-zinc-800 text-[10px] font-mono text-zinc-300 flex items-center gap-1.5 pointer-events-none">
                  <span className={`w-1.5 h-1.5 rounded-full ${isGrayscale ? "bg-zinc-400" : "bg-neon-green"}`} />
                  <span>{isGrayscale ? "TAP FOR COLOR" : "COLOR MODE"}</span>
                </div>

                <img
                  src="/profile.jpg"
                  alt="Karthik K K"
                  className={`w-full h-full object-cover object-top transition-all duration-700 ease-out flex-1 ${
                    isGrayscale
                      ? "grayscale contrast-125 brightness-95 md:group-hover:grayscale-0 md:group-hover:contrast-100"
                      : "grayscale-0 contrast-100"
                  }`}
                />
                <div className="absolute inset-0 border border-transparent group-hover:border-electric-blue/40 transition-colors duration-300 rounded-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#050507] via-[#050507]/90 to-transparent flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="block text-xs font-bold text-zinc-100 tracking-wide font-mono uppercase">
                      Karthik K K
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">
                      Full Stack &amp; Cloud Engineer
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-electric-blue">MCA • 2025</span>
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 2: Large Main Bio (2 columns) */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card3D className="h-full">
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-green via-electric-blue to-purple opacity-70" />

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-neon-green">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-[10px] font-mono text-zinc-400 tracking-wider">
                      BIOGRAPHY
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100">
                      Engineering Secure Software Across Web, Cloud &amp; Mobile
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      I am an <strong>MCA Student</strong> at SBRR Mahajana First Grade College PG Wing, Mysore, and a <strong>Full Stack Developer</strong> focused on application security, AWS cloud architecture, offline Android development, and web/network penetration testing.
                    </p>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      From building offline Kotlin document-processing pipelines and serverless 13-service AWS backends to running OWASP VAPT audits and OSINT intelligence dashboards, I care about systems that are both resilient under the hood and sharp on the surface.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-zinc-400 font-mono flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-electric-blue" />
                    Virajpet / Mysore, Karnataka
                  </span>
                  <span className="text-xs text-neon-green font-mono flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                    Building &amp; Auditing Daily
                  </span>
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 3: Cybersecurity */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-6 sm:p-7 rounded-2xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-purple">
                      <Shield className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">SECURITY AUDIT</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-zinc-100">Cybersecurity &amp; VAPT</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Practical offensive and defensive auditing aligned with industry security baselines:
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono">
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> Web &amp; Network VAPT Audits
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> OSINT &amp; Threat Recon
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-purple">&gt;</span> OWASP Top 10 Mitigation
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>Hackveil Security Intern</span>
                  <Terminal className="w-3.5 h-3.5 text-purple" />
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 4: Full Stack & AWS Cloud */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-6 sm:p-7 rounded-2xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-electric-blue">
                      <Layout className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">CLOUD &amp; WEB</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-zinc-100">Full Stack &amp; AWS Cloud</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      End-to-end apps backed by containerized APIs and AWS infrastructure:
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono">
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> Next.js, React, FastAPI, Flask
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> AWS VPC, EC2, S3, IAM, CDK
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-electric-blue">&gt;</span> Kotlin, Jetpack Compose, Docker
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>AWS Virtual Intern</span>
                  <Cloud className="w-3.5 h-3.5 text-electric-blue" />
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Box 5: ML & AI */}
          <motion.div variants={itemVariants}>
            <Card3D className="h-full">
              <div className="glass-card p-6 sm:p-7 rounded-2xl border border-zinc-800 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-neon-green">
                      <Brain className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">AI &amp; ML</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-zinc-100">AI &amp; Machine Learning</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Intelligent classification, geospatial vision, and LLM agent pipelines:
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-300 font-mono">
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> Scikit-Learn, PyTorch, Grad-CAM
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> Gemini AI, Hugging Face, Ollama
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-neon-green">&gt;</span> ML Kit OCR &amp; Explainable AI
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>OCI AI Certified 2025</span>
                  <span className="text-neon-green">ACTIVE</span>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

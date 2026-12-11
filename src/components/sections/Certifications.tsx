"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Cpu, Braces, Sparkles, Briefcase, CheckCircle2 } from "lucide-react";
import Card3D from "../ui/Card3D";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  topBar: string;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "2025",
      icon: Cloud,
      color: "text-purple border-purple/30 bg-purple/10",
      topBar: "from-purple/80 to-transparent",
    },
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      date: "Certified",
      icon: Cpu,
      color: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
      topBar: "from-electric-blue/80 to-transparent",
    },
    {
      title: "Career Management Essentials",
      issuer: "IBM",
      date: "Certified",
      icon: Briefcase,
      color: "text-neon-green border-neon-green/30 bg-neon-green/10",
      topBar: "from-neon-green/80 to-transparent",
    },
    {
      title: "Hands-On React Applications with React Hooks",
      issuer: "Infosys Springboard",
      date: "Certified",
      icon: Sparkles,
      color: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
      topBar: "from-electric-blue/80 to-transparent",
    },
    {
      title: "Software Engineering",
      issuer: "Infosys Springboard",
      date: "Certified",
      icon: Braces,
      color: "text-purple border-purple/30 bg-purple/10",
      topBar: "from-purple/80 to-transparent",
    },
    {
      title: "React with AI Training",
      issuer: "Internshala",
      date: "Certified",
      icon: Sparkles,
      color: "text-neon-green border-neon-green/30 bg-neon-green/10",
      topBar: "from-neon-green/80 to-transparent",
    },
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-purple tracking-widest uppercase">
            <span>05 //</span>
            <span>Verified Credentials</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              Certifications
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              20+ credentials earned — highlighting Oracle, IBM, Infosys Springboard &amp; Internshala
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-purple via-electric-blue to-transparent" />
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group"
              >
                <Card3D className="h-full">
                  <div className="glass-card p-6 rounded-2xl border border-zinc-800/80 h-full flex flex-col justify-between relative overflow-hidden group transition-all duration-300">
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${cert.topBar}`} />

                    {/* Header row */}
                    <div className="space-y-5 relative z-10">
                      <div className="flex items-center justify-between">
                        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${cert.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-[#0c0c12] border border-zinc-800 text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                          {cert.issuer}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-zinc-100 group-hover:text-white transition-colors leading-snug">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-zinc-800/80 w-full flex items-center justify-between text-[10px] text-zinc-400 font-mono relative z-10">
                      <span className="flex items-center gap-1.5 text-neon-green">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified Credential
                      </span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <Award className="w-3.5 h-3.5 text-zinc-500" />
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

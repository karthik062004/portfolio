"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Cpu, Braces, Sparkles, Briefcase } from "lucide-react";
import Card3D from "../ui/Card3D";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string; // Accent color configuration
  shadow: string;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "2025",
      icon: Cloud,
      color: "text-purple border-purple/30 bg-purple/10",
      shadow: "rgba(189, 0, 255, 0.15)",
    },
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      date: "Certified",
      icon: Cpu,
      color: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
      shadow: "rgba(0, 229, 255, 0.15)",
    },
    {
      title: "Career Management Essentials",
      issuer: "IBM",
      date: "Certified",
      icon: Briefcase,
      color: "text-neon-green border-neon-green/30 bg-neon-green/10",
      shadow: "rgba(57, 255, 20, 0.15)",
    },
    {
      title: "Hands-On React Applications with React Hooks",
      issuer: "Infosys Springboard",
      date: "Certified",
      icon: Sparkles,
      color: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
      shadow: "rgba(0, 229, 255, 0.15)",
    },
    {
      title: "Software Engineering",
      issuer: "Infosys Springboard",
      date: "Certified",
      icon: Braces,
      color: "text-purple border-purple/30 bg-purple/10",
      shadow: "rgba(189, 0, 255, 0.15)",
    },
    {
      title: "React with AI Training",
      issuer: "Internshala",
      date: "Certified",
      icon: Sparkles,
      color: "text-neon-green border-neon-green/30 bg-neon-green/10",
      shadow: "rgba(57, 255, 20, 0.15)",
    },
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Decorative background visual blob */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-l from-purple/5 to-transparent blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-purple">
            <span>05 //</span>
            <span>CREDENTIALS & CREDITS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Certifications
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-purple to-electric-blue" />
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group"
              >
                <Card3D className="h-full">
                  <div
                    className="glass-card p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/20 h-full flex flex-col justify-between items-center text-center relative overflow-hidden group hover:border-zinc-700 transition-all duration-300"
                    style={{
                      boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`,
                    }}
                  >
                    {/* Glowing background spot on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                      style={{
                        background: `radial-gradient(120px circle at 50% 50%, ${cert.shadow}, transparent 80%)`,
                      }}
                    />

                    {/* Badge Icon graphic */}
                    <div className="space-y-4 relative z-10 flex flex-col items-center">
                      <div
                        className={`w-14 h-14 rounded-full border flex items-center justify-center relative ${cert.color} shadow-lg`}
                      >
                        {/* Orbit outline rings */}
                        <div className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-25" />
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-zinc-200 group-hover:text-white transition-colors line-clamp-2 px-1">
                          {cert.title}
                        </h3>
                        <p className="text-[10px] text-zinc-500 font-medium font-mono uppercase tracking-wide">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-900 w-full flex items-center justify-between text-[10px] text-zinc-500 font-mono relative z-10">
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-zinc-600" /> Verify
                      </span>
                      <span>{cert.date}</span>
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

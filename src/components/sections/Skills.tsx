"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ShieldCheck, Code, Globe, Database, Brain, GitPullRequest } from "lucide-react";
import Card3D from "../ui/Card3D";

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string; // Theme color (neon-green, electric-blue, purple)
  borderColor: string;
  shadowColor: string;
  skills: string[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const skillCategories: SkillCategory[] = [
    {
      id: "languages",
      name: "Languages",
      icon: Code,
      color: "text-purple",
      borderColor: "group-hover:border-purple/40",
      shadowColor: "rgba(189, 0, 255, 0.15)",
      skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "PHP", "SQL", "HTML5", "CSS3", "Bash"],
    },
    {
      id: "frameworks",
      name: "Frameworks",
      icon: Globe,
      color: "text-electric-blue",
      borderColor: "group-hover:border-electric-blue/40",
      shadowColor: "rgba(0, 229, 255, 0.15)",
      skills: ["React", "Next.js", "Flask", "FastAPI", "Jetpack Compose"],
    },
    {
      id: "backend",
      name: "Backend & Databases",
      icon: Database,
      color: "text-neon-green",
      borderColor: "group-hover:border-neon-green/40",
      shadowColor: "rgba(57, 255, 20, 0.15)",
      skills: ["SQLite", "MySQL", "XAMPP", "Apache POI", "REST APIs", "JWT Auth"],
    },
    {
      id: "frontend",
      name: "Frontend Styling",
      icon: Terminal,
      color: "text-electric-blue",
      borderColor: "group-hover:border-electric-blue/40",
      shadowColor: "rgba(0, 229, 255, 0.15)",
      skills: ["Tailwind CSS", "Bootstrap", "Framer Motion"],
    },
    {
      id: "security",
      name: "Cyber Security",
      icon: ShieldCheck,
      color: "text-purple",
      borderColor: "group-hover:border-purple/40",
      shadowColor: "rgba(189, 0, 255, 0.15)",
      skills: [
        "VAPT",
        "Penetration Testing",
        "Vulnerability Assessment",
        "Google Dorking",
        "OSINT",
        "Networking",
        "Linux",
        "OWASP Top 10",
        "Burp Suite",
        "Nmap",
        "Wireshark",
      ],
    },
    {
      id: "ml",
      name: "AI & Machine Learning",
      icon: Brain,
      color: "text-neon-green",
      borderColor: "group-hover:border-neon-green/40",
      shadowColor: "rgba(57, 255, 20, 0.15)",
      skills: ["Scikit-Learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Hugging Face", "Gemini AI", "Prompt Engineering"],
    },
    {
      id: "tools",
      name: "Cloud & DevOps",
      icon: GitPullRequest,
      color: "text-electric-blue",
      borderColor: "group-hover:border-electric-blue/40",
      shadowColor: "rgba(0, 229, 255, 0.15)",
      skills: ["AWS (VPC, EC2, S3, IAM, CloudWatch, SNS)", "AWS CDK", "Lambda", "DynamoDB", "Docker", "Git", "GitHub"],
    },
  ];

  const filteredCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Decorative gradient blur background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple/5 via-electric-blue/5 to-neon-green/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Heading */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-electric-blue">
            <span>02 //</span>
            <span>EXPERTISE & TOOLS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Technical Skills
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-electric-blue to-purple" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-zinc-900 pb-6">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all hoverable cursor-pointer ${
              activeCategory === "all"
                ? "bg-zinc-900 border border-zinc-800 text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all hoverable cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-zinc-900 border border-zinc-800 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group"
                >
                  <Card3D className="h-full">
                    <div
                      className={`glass-card p-6 rounded-xl border border-zinc-800/80 h-full flex flex-col justify-between transition-all duration-300 relative ${cat.borderColor}`}
                      style={{
                        boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`,
                      }}
                    >
                      {/* Glow light effect under hover */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                        style={{
                          background: `radial-gradient(150px circle at 50% 50%, ${cat.shadowColor}, transparent 80%)`,
                        }}
                      />

                      <div>
                        {/* Title bar */}
                        <div className="flex items-center gap-3 mb-6 relative z-10">
                          <div className={`p-2 rounded-lg bg-zinc-900 border border-zinc-850 ${cat.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="text-sm font-semibold text-zinc-100">{cat.name}</h3>
                        </div>

                        {/* List of skills */}
                        <div className="flex flex-wrap gap-2 relative z-10">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded bg-zinc-900/60 border border-zinc-850 text-xs text-zinc-300 hover:text-zinc-100 hover:border-zinc-700 transition-all font-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Small subtle border glow footer */}
                      <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono relative z-10">
                        <span>Category: {cat.id.toUpperCase()}</span>
                        <span>{cat.skills.length} items</span>
                      </div>
                    </div>
                  </Card3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

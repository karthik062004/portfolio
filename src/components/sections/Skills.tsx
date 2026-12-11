"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ShieldCheck, Code, Globe, Database, Brain, GitPullRequest } from "lucide-react";
import Card3D from "../ui/Card3D";

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  accentBar: string;
  borderColor: string;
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
      accentBar: "from-purple/70 to-transparent",
      borderColor: "group-hover:border-purple/40",
      skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "PHP", "SQL", "HTML5", "CSS3", "Bash"],
    },
    {
      id: "frameworks",
      name: "Frameworks",
      icon: Globe,
      color: "text-electric-blue",
      accentBar: "from-electric-blue/70 to-transparent",
      borderColor: "group-hover:border-electric-blue/40",
      skills: ["React", "Next.js", "Flask", "FastAPI", "Jetpack Compose"],
    },
    {
      id: "backend",
      name: "Backend & Databases",
      icon: Database,
      color: "text-neon-green",
      accentBar: "from-neon-green/70 to-transparent",
      borderColor: "group-hover:border-neon-green/40",
      skills: ["SQLite", "MySQL", "XAMPP", "Apache POI", "REST APIs", "JWT Auth"],
    },
    {
      id: "frontend",
      name: "Frontend Styling",
      icon: Terminal,
      color: "text-electric-blue",
      accentBar: "from-electric-blue/70 to-transparent",
      borderColor: "group-hover:border-electric-blue/40",
      skills: ["Tailwind CSS", "Bootstrap", "Framer Motion"],
    },
    {
      id: "security",
      name: "Cyber Security",
      icon: ShieldCheck,
      color: "text-purple",
      accentBar: "from-purple/70 to-transparent",
      borderColor: "group-hover:border-purple/40",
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
      accentBar: "from-neon-green/70 to-transparent",
      borderColor: "group-hover:border-neon-green/40",
      skills: ["Scikit-Learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Hugging Face", "Gemini AI", "Prompt Engineering"],
    },
    {
      id: "tools",
      name: "Cloud & DevOps",
      icon: GitPullRequest,
      color: "text-electric-blue",
      accentBar: "from-electric-blue/70 to-transparent",
      borderColor: "group-hover:border-electric-blue/40",
      skills: ["AWS (VPC, EC2, S3, IAM, CloudWatch, SNS)", "AWS CDK", "Lambda", "DynamoDB", "Docker", "Git", "GitHub"],
    },
  ];

  const filteredCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Heading */}
        <div className="mb-12 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-electric-blue tracking-widest uppercase">
            <span>02 //</span>
            <span>Expertise &amp; Stack</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              Technical Skills
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              Filter by engineering domain
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-electric-blue via-purple to-transparent" />
        </div>

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 p-1.5 rounded-2xl border border-zinc-800/80 bg-[#08080c] w-fit">
          <button
            onClick={() => setActiveCategory("all")}
            className={`relative px-3.5 py-2 rounded-xl text-xs font-mono transition-colors hoverable cursor-pointer ${
              activeCategory === "all" ? "text-white font-semibold" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="skillsFilterPill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-zinc-800 border border-zinc-700/80 -z-10"
              />
            )}
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-mono transition-colors hoverable cursor-pointer ${
                activeCategory === cat.id ? "text-white font-semibold" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="skillsFilterPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-zinc-800 border border-zinc-700/80 -z-10"
                />
              )}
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
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group"
                >
                  <Card3D className="h-full">
                    <div
                      className={`glass-card p-6 rounded-2xl border border-zinc-800/80 h-full flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${cat.borderColor}`}
                    >
                      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${cat.accentBar}`} />

                      <div>
                        {/* Title bar */}
                        <div className="flex items-center justify-between mb-5 relative z-10">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl bg-zinc-900 border border-zinc-800 ${cat.color}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-bold text-zinc-100">{cat.name}</h3>
                          </div>
                          <span className="text-[10px] font-mono text-zinc-500 px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800/80">
                            {cat.skills.length}
                          </span>
                        </div>

                        {/* List of skills */}
                        <div className="flex flex-wrap gap-2 relative z-10">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-lg bg-[#0c0c12] border border-zinc-800/90 text-xs text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors font-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 pt-3.5 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-500 font-mono relative z-10">
                        <span>DOMAIN // {cat.id.toUpperCase()}</span>
                        <span className={cat.color}>VERIFIED</span>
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

"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy, ShieldCheck, Cloud } from "lucide-react";
import Card3D from "../ui/Card3D";

interface TimelineItem {
  id: string;
  type: "education" | "experience" | "training" | "hackathon";
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  description: string;
  skills?: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  badgeColor: string;
}

export default function Experience() {
  const timelineItems: TimelineItem[] = [
    {
      id: "mca",
      type: "education",
      title: "Master of Computer Applications (MCA)",
      subtitle: "Postgraduate Degree • 8.5 CGPA",
      organization: "SBRR Mahajana First Grade College PG Wing, Mysore",
      date: "2025 - Present",
      description:
        "Focused on advanced software engineering paradigms, database architectures, machine learning models, AWS cloud, and cybersecurity operations. Building full-stack projects and exploring AI solutions.",
      skills: ["Advanced Java", "Web Technologies", "Machine Learning", "AWS Cloud", "Software Architectures"],
      icon: GraduationCap,
      color: "text-purple border-purple/40 bg-purple/10",
      badgeColor: "text-purple border-purple/30 bg-purple/10",
    },
    {
      id: "aws-internship",
      type: "experience",
      title: "AWS Virtual Internship",
      subtitle: "AWS, VPC, EC2, S3, IAM, CloudWatch • Remote (Virtual)",
      organization: "Internship Studio",
      date: "09/2026 – 11/2026",
      description:
        "Completed a project-based internship on AWS (VPC, EC2, S3, IAM, CloudWatch/SNS) and applied it to a secure web deployment on Linux.",
      skills: ["AWS", "VPC", "EC2", "S3", "IAM", "CloudWatch", "SNS", "Linux"],
      icon: Cloud,
      color: "text-electric-blue border-electric-blue/40 bg-electric-blue/10",
      badgeColor: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
    },
    {
      id: "internship",
      type: "experience",
      title: "VAPT & Ethical Hacking Intern",
      subtitle: "Cyber Security Internship • Remote",
      organization: "Hackveil Security",
      date: "June 2026 - August 2026",
      description:
        "Actively conducted Vulnerability Assessment & Penetration Testing (VAPT) audits for web applications. Helped fix 12+ categories of high-risk vulnerabilities, reviewed 15+ threat vectors, and audited 8 network setups for compliance with OWASP security standards.",
      skills: ["Ethical Hacking", "Web Security", "Penetration Testing", "Network Security", "OWASP"],
      icon: Briefcase,
      color: "text-neon-green border-neon-green/40 bg-neon-green/10",
      badgeColor: "text-neon-green border-neon-green/30 bg-neon-green/10",
    },
    {
      id: "bca",
      type: "education",
      title: "Bachelor of Computer Applications (BCA)",
      subtitle: "Undergraduate Degree • 8.47 CGPA",
      organization: "St. Anne's Degree College, Virajpet, Kodagu",
      date: "2022 - 2025",
      description:
        "Gained a strong foundation in computer science, software development, data structures, and database management. Developed custom desktop applications and web portals.",
      skills: ["C", "C++", "Java", "Python", "SQL", "HTML & CSS"],
      icon: GraduationCap,
      color: "text-electric-blue border-electric-blue/40 bg-electric-blue/10",
      badgeColor: "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
    },
    {
      id: "security-training",
      type: "training",
      title: "Cyber Security & OSINT Training",
      subtitle: "Specialized Security Track",
      organization: "Self-Paced & Bootcamps",
      date: "2023 - Present",
      description:
        "Completed exhaustive hands-on labs in penetration testing, threat hunting, Google Dorking methodologies, metadata extraction, and security network analysis using standard industry suites.",
      skills: ["Burp Suite", "Nmap", "Wireshark", "Linux Shell", "OSINT"],
      icon: ShieldCheck,
      color: "text-purple border-purple/40 bg-purple/10",
      badgeColor: "text-purple border-purple/30 bg-purple/10",
    },
    {
      id: "hackathons",
      type: "hackathon",
      title: "Hackathons & Capture The Flag (CTF)",
      subtitle: "Hacking Tournaments",
      organization: "Various Security Platforms",
      date: "2023 - Present",
      description:
        "Participated in competitive programming hackathons and cybersecurity CTFs. Solved challenges in cryptography, reverse engineering, web exploitation, and network packet analysis.",
      skills: ["Exploits", "Cryptography", "Network Packet Analysis", "Teamwork"],
      icon: Trophy,
      color: "text-neon-green border-neon-green/40 bg-neon-green/10",
      badgeColor: "text-neon-green border-neon-green/30 bg-neon-green/10",
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-neon-green tracking-widest uppercase">
            <span>04 //</span>
            <span>Timeline &amp; Journey</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              Experience &amp; Education
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              Internships, academics &amp; security training
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-neon-green via-purple to-transparent" />
        </div>

        {/* Precision Timeline */}
        <div className="relative border-l border-zinc-800 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-8">
          {timelineItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[37px] sm:-left-[53px] top-6 w-6 h-6 rounded-full border flex items-center justify-center z-10 bg-[#050507] ${item.color}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                <Card3D>
                  <div className="glass-card p-6 sm:p-7 rounded-2xl border border-zinc-800/80 space-y-4 relative group overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-zinc-700/70 to-transparent group-hover:via-electric-blue/60 transition-all duration-300" />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md border ${item.badgeColor}`}
                          >
                            {item.type}
                          </span>
                          <span className="text-xs font-mono text-zinc-400">
                            {item.organization}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-zinc-100 pt-1 group-hover:text-white transition-colors tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-400 font-medium">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="text-xs text-zinc-300 font-mono bg-[#0c0c12] border border-zinc-800 px-3 py-1.5 rounded-xl w-fit shrink-0">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>

                    {item.skills && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-[#0c0c12] border border-zinc-800/90 text-[10px] font-mono text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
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

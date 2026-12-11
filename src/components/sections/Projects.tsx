"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  BookOpen,
  Sparkles,
  Terminal,
  X,
  Cpu,
} from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import Card3D from "../ui/Card3D";

interface Project {
  id: string;
  title: string;
  category: "frontend" | "cybersecurity" | "ml";
  tag?: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  coverImage: string;
  caseStudy?: {
    problem: string;
    solution: string;
    architecture: string[];
  };
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"all" | "frontend" | "cybersecurity" | "ml">("frontend");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    // --- FULL STACK & CLOUD ---
    {
      id: "game-vault",
      title: "Game Vault",
      category: "frontend",
      tag: "Best Full Stack Project",
      featured: true,
      description:
        "Game Vault is a premium Full Stack Game Store and Digital Library providing a complete Steam-inspired experience. Discover, purchase, simulate downloads, and manage games through an elegant, dark interface.",
      tech: ["Flask", "Python", "SQLite", "HTML", "CSS", "JavaScript", "CheapShark API"],
      features: [
        "CheapShark API Integration for live price comparisons",
        "Server-Sent Events (SSE) for interactive download simulations",
        "Dual Currency (INR/USD) options and EMI calculator plans",
        "Complete Admin Dashboard for store catalog edits",
        "Wishlist, secure fake checkout, and grid/list search filters",
      ],
      github: "https://github.com/karthik062004/gamestore",
      coverImage: "/covers/cover-fullstack.jpg",
      caseStudy: {
        problem:
          "E-commerce stores often rely on hardcoded assets and lack responsive pricing structures, providing poor user experiences during high-traffic sales or currency variations.",
        solution:
          "Leveraged the CheapShark API to pull live product deals in real-time, built an EMI payments logic engine to divide plans dynamically, and used HTML5 Server-Sent Events (SSE) to push download updates to clients asynchronously without polling overhead.",
        architecture: [
          "Python Flask web application controller mapping SQLite database models.",
          "CheapShark live endpoints synced with Client UI fetches.",
          "SSE connections routing live byte buffers for interactive file simulations.",
        ],
      },
    },
    {
      id: "resume-builder",
      title: "Interactive Resume Builder",
      category: "frontend",
      tag: "Web Productivity",
      description:
        "A premium interactive web application enabling candidates to construct, structure, live-edit, and output industry-grade developer resumes with clean configurations.",
      tech: ["HTML", "CSS", "JavaScript"],
      features: [
        "Interactive form-to-paper real-time layout syncing",
        "Clean, standardized corporate template alignments",
        "Export configurations optimized for modern web prints",
      ],
      github: "https://github.com/karthik062004/resumebuilder",
      coverImage: "/covers/cover-fullstack.jpg",
      caseStudy: {
        problem:
          "A major problem candidates face is configuring structural spacing in Microsoft Word/PDF tools that breaks easily on simple edits, leading to ATS scanner issues.",
        solution:
          "Engineered a dedicated CSS printing grid with strict size metrics. Standardizing print margins guarantees a clean single-page PDF output directly from standard browser print controls.",
        architecture: [
          "HTML document structural trees mapped to local input fields.",
          "CSS layout engine utilizing strict flex alignments to prevent text overlapping.",
          "JavaScript handlers parsing details on input change triggers.",
        ],
      },
    },
    {
      id: "elearning",
      title: "Responsive E-Learning Portal",
      category: "frontend",
      tag: "EdTech Web",
      description:
        "A beautiful, responsive education portal offering course discovery navigation, lecture modules, and interactive certifications grids.",
      tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      features: [
        "Responsive grid layout adapts to Mobile, Tablet, and Desktop screens",
        "Interactive course playlists and lecture cards",
        "Hosted live on GitHub Pages for optimal fast content delivery",
      ],
      github: "https://github.com/karthik062004/elearningwebsite.github.io",
      demo: "https://karthik062004.github.io/elearningwebsite.github.io/",
      coverImage: "/covers/cover-fullstack.jpg",
      caseStudy: {
        problem:
          "Traditional educational websites suffer from heavy bundle weights and loading delays, rendering content unusable on low-bandwidth rural connections.",
        solution:
          "Rebuilt the client layer using optimized vanilla elements to eliminate runtime overhead. The entire application bundle loads instantly and functions reliably on low-tier mobile networks.",
        architecture: [
          "Static, minified HTML structure serving optimized media nodes.",
          "Vanilla styling modules delivering 60fps animations with zero style packages.",
          "GitHub actions pipeline for automated, fast static deployments.",
        ],
      },
    },
    {
      id: "doc-converter",
      title: "Universal Document Converter APK",
      category: "frontend",
      tag: "Offline Android Utility",
      description:
        "A robust offline Android application built in Kotlin & Jetpack Compose. Converts a variety of formats (Word, PDF, Excel, HTML, Markdown, CSV, JSON, and Images) completely offline, utilizing advanced parsing engines, optical character recognition (OCR), and background workers.",
      tech: ["Kotlin", "Jetpack Compose", "Room DB", "WorkManager", "Google ML Kit (OCR)", "Apache POI", "PDFBox"],
      features: [
        "Offline formats conversion pipeline (Docx, PDF, XLSX, images, HTML, Markdown, CSV, JSON)",
        "Google ML Kit Text Recognition handler for OCR camera extraction",
        "Direct PDF modifications: Merging, splitting, watermarking, signing, and password encryption",
        "CoroutineWorker background processes logging progress to Room DB",
        "Built-in offline extractive summarizer using native tokenizers",
      ],
      github: "https://github.com/karthik062004/UniversalDocumentConverter",
      coverImage: "/covers/cover-fullstack.jpg",
      caseStudy: {
        problem:
          "Traditional mobile conversion apps rely on remote server uploads, creating high privacy risks for sensitive data and requiring high network bandwidth.",
        solution:
          "Ported advanced document engines (Apache POI, PDFBox, Google ML Kit OCR) to run entirely client-side on Android. Integrated Android WorkManager for robust, battery-optimized background execution.",
        architecture: [
          "Jetpack Compose UI observing ViewModel states mapped via Room LiveData.",
          "Apache POI and PDFBox libraries parsing and writing file streams client-side.",
          "WorkManager executing CoroutineWorkers to handle long-running background pipeline tasks.",
        ],
      },
    },
    {
      id: "aws-cloud-infra",
      title: "AWS Cloud Infrastructure & Web Deployment",
      category: "frontend",
      tag: "AWS Cloud",
      description:
        "Built a custom AWS VPC hosting an Apache web server on Ubuntu with SSH restricted to a trusted IP, IAM role log syncing to S3, automated EBS backups, CloudWatch/SNS alerts at 70% CPU, and a Bash log-parsing script (awk/grep) tracking 300+ requests, 404/500 errors, and unique visitors.",
      tech: ["AWS VPC", "EC2", "S3", "IAM", "CloudWatch", "SNS", "Linux", "Bash"],
      features: [],
      coverImage: "/covers/cover-cloud.jpg",
    },
    {
      id: "serverless-ecommerce",
      title: "Serverless Event-Driven E-Commerce Backend",
      category: "frontend",
      tag: "13 AWS Services",
      description:
        "Production-ready serverless event-driven e-commerce backend architected with 13 AWS services using AWS CDK (IaC). Features Cognito auth, API Gateway REST endpoints, Lambda compute, DynamoDB storage, SQS/EventBridge order queues, S3 thumbnail generation, SES/SNS notifications, and CloudWatch/X-Ray tracing.",
      tech: ["AWS CDK", "API Gateway", "Lambda", "DynamoDB", "Cognito", "S3", "SQS", "EventBridge"],
      features: [],
      coverImage: "/covers/cover-cloud.jpg",
    },
    {
      id: "cloud-file-converter",
      title: "Cloud File Converter",
      category: "frontend",
      tag: "AWS S3 + Flask",
      description:
        "Containerized Flask cloud conversion service integrated with AWS S3 via Boto3. Accepts text file uploads, generates formatted PDF documents with ReportLab, stores both source and converted files in S3 buckets, and serves direct file downloads.",
      tech: ["Python", "Flask", "AWS S3", "Boto3", "ReportLab", "Docker"],
      features: [],
      github: "https://github.com/karthik062004/cloud-file-converter",
      coverImage: "/covers/cover-cloud.jpg",
    },
    {
      id: "homestay-booking",
      title: "Elixir Luxury Resort & Homestay Booking",
      category: "frontend",
      tag: "Full Stack App",
      description:
        "Full-stack luxury resort and homestay booking platform featuring a Next.js App Router guest portal with interactive availability calendars, a FastAPI REST backend with SQLAlchemy ORM, and JWT role-based authentication for guest bookings and administrative controls.",
      tech: ["Next.js", "React", "FastAPI", "SQLAlchemy", "SQLite", "PostgreSQL", "JWT"],
      features: [],
      coverImage: "/covers/cover-fullstack.jpg",
    },

    // --- CYBER SECURITY ---
    {
      id: "dorkmaster",
      title: "DorkMaster OSINT",
      category: "cybersecurity",
      tag: "Threat Recon Platform",
      featured: true,
      description:
        "DorkMaster OSINT is an advanced cybersecurity platform that simplifies Google Dorking and intelligence gathering. Instead of scraping Google, it generates valid search queries and targets direct scans across WHOIS, Wayback, Censys, and Shodan.",
      tech: ["FastAPI", "SQLite", "JWT Auth", "Docker", "Next.js", "TailwindCSS", "Framer Motion"],
      features: [
        "Visual query builder supporting 1000+ indexed Google Dorks",
        "Platform integrations with Shodan, Wayback, AbuseIPDB, Censys, and WHOIS",
        "Local risk score engine and syntax query validators",
        "Threat Intelligence Dashboard built with a responsive Dark Hacker UI",
        "Automated rules engine powered by Gemini AI search adapter suggestions",
      ],
      github: "https://github.com/karthik062004/google-dorking",
      coverImage: "/covers/cover-security.jpg",
      caseStudy: {
        problem:
          "Traditional web scraping scripts targeting search engines violate TOS policies and lead to IP blocking, interrupting critical vulnerability reconnaissance.",
        solution:
          "Developed a visual search logic adapter that lets security analysts build nested logic arrays, translate them to valid, validated Google Dork syntax, and securely open direct queries in the browser.",
        architecture: [
          "FastAPI backend engine hosting risk grading rules.",
          "Next.js app router client delivering terminal UI.",
          "SQLite JWT Session records storing custom dork structures.",
        ],
      },
    },
    {
      id: "nmap-ml-analyzer",
      title: "Nmap ML Security Analyzer",
      category: "cybersecurity",
      tag: "Defensive ML",
      description:
        "Defensive machine learning security tool that parses chronological Nmap XML network scans using an IsolationForest anomaly detector and RandomForest risk classifier blended with CVSS/NSE scoring to detect host behavioral drift, high-risk ports, and obfuscated banners in HTML, JSON, and CSV reports.",
      tech: ["Python", "Scikit-Learn", "IsolationForest", "RandomForest", "Nmap XML", "CVSS"],
      features: [],
      coverImage: "/covers/cover-security.jpg",
    },

    // --- AI & MACHINE LEARNING ---
    {
      id: "spam-email-detector",
      title: "Spam Email Detector",
      category: "ml",
      tag: "AI Security Shield",
      featured: true,
      description:
        "A production-quality machine learning classification gateway that isolates spam and phishing emails. Built with an automated model search pipeline, custom NLP token preprocessing, structural meta-features extraction, and an on-the-fly Explainable AI (XAI) engine.",
      tech: ["Python", "Flask", "Scikit-Learn", "NLTK", "SQLite", "Docker", "FPDF2"],
      features: [
        "Interactive analytics and cross-validation training leaderboard",
        "Explainable AI (XAI) word-token contribution calculations",
        "Bulk drag-and-drop parsing for EML, CSV, XLSX, and TXT files",
        "Automated model comparison electing a Linear SVM with 98.7% test accuracy",
        "SQLite-backed audit trail and custom PDF scan report generator",
      ],
      github: "https://github.com/karthik062004/SpamEmailDetector",
      coverImage: "/covers/cover-ml.jpg",
      caseStudy: {
        problem:
          "Traditional heuristic filters fail to parse adversarial spam adjustments, allowing malware payloads and social engineering scams to bypass inbox defenses.",
        solution:
          "Engineered a fully preprocessed text classifier stacking TF-IDF weights and normalized meta-features, delivering high-margin separation and explainable model coefficients.",
        architecture: [
          "Automated NLTK lemmatization pipeline.",
          "Linear SVM model classifier optimized via grid cross-validation.",
          "Flask API engine with custom token CSRF checks and rate limiters.",
        ],
      },
    },
    {
      id: "shanks-assistant",
      title: "Shanks — Modular Personal AI Assistant",
      category: "ml",
      tag: "Voice + Agentic AI",
      description:
        "Modular personal AI assistant combining speech-to-text, text-to-speech, local wake-word detection, short/long-term SQLite cognitive memory, filesystem sandboxing, and a three-tier safety authorization model supporting Gemini, OpenAI, and local Ollama LLMs behind a real-time WebSocket dashboard.",
      tech: ["Python", "FastAPI", "Gemini AI", "Ollama", "SQLite", "STT / TTS", "WebSockets"],
      features: [],
      coverImage: "/covers/cover-ai.jpg",
    },
    {
      id: "luffy-jarvis",
      title: "Luffy — Jarvis-Style AI System Assistant",
      category: "ml",
      tag: "AI System Control",
      description:
        "Jarvis-inspired desktop AI assistant pairing a React and Vite interface with a Node.js/Express backend, Google Gemini AI reasoning, and real-time hardware telemetry tracking live CPU load, RAM allocation, disk storage, battery status, and network interfaces.",
      tech: ["React", "Vite", "Node.js", "Express", "Gemini AI", "System Telemetry"],
      features: [],
      coverImage: "/covers/cover-ai.jpg",
    },
    {
      id: "satellite-land-classification",
      title: "Satellite Land Classification (Kodagu)",
      category: "ml",
      tag: "Computer Vision",
      description:
        "Hybrid satellite imagery land-cover classification and change-detection platform for Kodagu combining a 2062-D deep and spectral feature Random Forest pipeline with a PyTorch EuroSAT CNN, Grad-CAM visual explainability heatmaps, Flask API, and React dashboard.",
      tech: ["Python", "PyTorch", "Scikit-Learn", "Random Forest", "Grad-CAM", "Flask", "React"],
      features: [],
      coverImage: "/covers/cover-ml.jpg",
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  const counts = {
    all: projects.length,
    frontend: projects.filter((p) => p.category === "frontend").length,
    cybersecurity: projects.filter((p) => p.category === "cybersecurity").length,
    ml: projects.filter((p) => p.category === "ml").length,
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-12 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-purple tracking-widest uppercase">
            <span>03 //</span>
            <span>Portfolio Showcase</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              Projects
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              {projects.length} shipped engineering, cloud, security &amp; AI systems
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-purple via-electric-blue to-transparent" />
        </div>

        {/* Animated Category Pill Switcher */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border border-zinc-800/80 bg-[#08080c]">
            {[
              { id: "all", label: "ALL PROJECTS", count: counts.all },
              { id: "frontend", label: "FULL STACK & CLOUD", count: counts.frontend },
              { id: "cybersecurity", label: "CYBER SECURITY", count: counts.cybersecurity },
              { id: "ml", label: "AI & ML", count: counts.ml },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "all" | "frontend" | "cybersecurity" | "ml")}
                  className={`relative px-3.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-mono tracking-wider transition-colors cursor-pointer flex items-center gap-2 hoverable ${
                    isActive ? "text-white font-semibold" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-zinc-800 border border-zinc-700/80 -z-10"
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      isActive ? "bg-zinc-950 text-electric-blue" : "bg-zinc-900 text-zinc-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group"
            >
              <Card3D className="h-full">
                <div className="glass-card rounded-2xl border border-zinc-800/80 overflow-hidden flex flex-col justify-between h-full group transition-all duration-300">
                  {/* 16:9 Domain Cover Banner */}
                  <div className="aspect-[16/9] w-full relative border-b border-zinc-800/80 overflow-hidden bg-[#070b12]">
                    <img
                      src={project.coverImage}
                      alt={`${project.title} cover`}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent pointer-events-none" />
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      {project.tag && (
                        <span className="inline-flex items-center gap-1.5 bg-[#0c0c12] border border-zinc-800 text-[10px] text-zinc-300 font-mono px-2.5 py-1 rounded-full select-none">
                          <Sparkles className="w-3 h-3 text-neon-green" />
                          {project.tag}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-zinc-100 group-hover:text-white transition-colors tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-1">
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((badge) => (
                          <span
                            key={badge}
                            className="px-2.5 py-1 rounded-lg bg-[#0c0c12] border border-zinc-800/90 text-[10px] font-mono text-zinc-300"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      {(project.github || project.demo || (project.caseStudy && project.category !== "ml")) && (
                        <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-zinc-800/80 text-xs">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-2 rounded-xl bg-zinc-900 text-zinc-200 hover:text-white hover:bg-zinc-800 border border-zinc-800 flex items-center gap-1.5 hoverable font-mono"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code</span>
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-2 rounded-xl bg-zinc-900 text-zinc-200 hover:text-white hover:bg-zinc-800 border border-zinc-800 flex items-center gap-1.5 hoverable font-mono"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-electric-blue" />
                              <span>Demo</span>
                            </a>
                          )}
                          {project.caseStudy && project.category !== "ml" && (
                            <button
                              onClick={() => setSelectedProject(project)}
                              className="px-3.5 py-2 rounded-xl bg-zinc-100 text-zinc-950 hover:bg-white font-semibold flex items-center gap-1.5 cursor-pointer hoverable"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Case Study</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {selectedProject && selectedProject.caseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#0a0a0c] border border-zinc-800 rounded-xl shadow-2xl p-6 md:p-8 z-10 max-h-[85vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Project Case Study
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-lg border border-zinc-800 hover:text-white transition-all hover:bg-zinc-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-900">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    PROBLEM STATEMENT
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-950 p-3 rounded border border-zinc-900">
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                    THE SOLUTION
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-950 p-3 rounded border border-zinc-900">
                    {selectedProject.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-electric-blue" />
                  SYSTEM ARCHITECTURE
                </h4>
                <div className="bg-zinc-950 p-4 rounded border border-zinc-900 font-mono text-[10px] text-zinc-300 space-y-2 leading-relaxed">
                  {selectedProject.caseStudy.architecture.map((step, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-electric-blue">{idx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-purple" />
                  KEY CAPABILITIES
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 bg-zinc-900/20 p-2 border border-zinc-900 rounded">
                      <span className="text-neon-green font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-zinc-900">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white text-xs flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white text-xs flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4 text-electric-blue" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-medium cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

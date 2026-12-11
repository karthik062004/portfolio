"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  BookOpen,
  Sparkles,
  Terminal,
  Shield,
  Brain,
  X,
  Play,
  Cpu,
  Cloud,
  Server,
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
  visualMockup: React.ReactNode;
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
    // --- FRONTEND ---
    {
      id: "game-vault",
      title: "Game Vault",
      category: "frontend",
      tag: "⭐ Best Full Stack Project",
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#070709] flex flex-col font-mono text-[9px] text-zinc-400 overflow-hidden">
          {/* Header */}
          <div className="border-b border-zinc-800 p-2 flex items-center justify-between bg-zinc-900/40 select-none">
            <span className="text-zinc-200 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green" /> GameVault Store
            </span>
            <span className="text-zinc-500">USD/INR Toggle</span>
          </div>
          {/* Game Store Layout */}
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 border border-zinc-800 bg-zinc-950/80 rounded flex flex-col justify-between h-16">
                <span className="text-zinc-300 font-bold">Cyberpunk 2077</span>
                <div className="flex justify-between items-center text-[7px]">
                  <span className="text-green-400 font-bold">-60% $19.99</span>
                  <span className="text-zinc-500">EMI $1.99/mo</span>
                </div>
              </div>
              <div className="p-2 border border-zinc-850 bg-zinc-950/40 rounded flex flex-col justify-between h-16 opacity-75">
                <span className="text-zinc-400">Elden Ring</span>
                <div className="flex justify-between items-center text-[7px]">
                  <span className="text-zinc-300 font-bold">$59.99</span>
                  <span className="text-zinc-600">CheapShark API</span>
                </div>
              </div>
            </div>
            {/* SSE Progress */}
            <div className="p-2 border border-zinc-800 bg-zinc-900/30 rounded mt-2">
              <div className="flex justify-between text-[7px] text-zinc-400 mb-1 select-none">
                <span>Downloading Asset...</span>
                <span>78.4 MB/s (62% Done)</span>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-electric-blue to-purple h-full w-[62%]" />
              </div>
            </div>
          </div>
        </div>
      ),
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
      description:
        "A premium interactive web application enabling candidates to construct, structure, live-edit, and output industry-grade developer resumes with clean configurations.",
      tech: ["HTML", "CSS", "JavaScript"],
      features: [
        "Interactive form-to-paper real-time layout syncing",
        "Clean, standardized corporate template alignments",
        "Export configurations optimized for modern web prints",
      ],
      github: "https://github.com/karthik062004/resumebuilder",
      visualMockup: (
        <div className="absolute inset-0 bg-[#09090b] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-500 overflow-hidden">
          <div className="border border-zinc-800 bg-zinc-950 p-2 flex-1 rounded flex gap-2">
            {/* Left section editor */}
            <div className="w-1/2 border-r border-zinc-900 pr-2 space-y-1.5">
              <div className="h-2 w-10 bg-zinc-800 rounded" />
              <div className="h-3 w-full bg-zinc-900 rounded border border-zinc-800 flex items-center px-1 text-[6px] text-zinc-400">
                Karthik K K
              </div>
              <div className="h-3 w-full bg-zinc-900 rounded border border-zinc-800 flex items-center px-1 text-[6px] text-zinc-400">
                MCA student...
              </div>
            </div>
            {/* Right section paper preview */}
            <div className="w-1/2 bg-zinc-900/30 p-1.5 flex flex-col gap-1 rounded border border-zinc-850">
              <div className="h-1.5 w-12 bg-white/70 rounded self-center" />
              <div className="h-1 w-full bg-zinc-800 rounded" />
              <div className="h-1 w-full bg-zinc-800 rounded" />
              <div className="h-1.5 w-8 bg-electric-blue/40 rounded mt-1" />
              <div className="h-1 w-full bg-zinc-800 rounded" />
              <div className="h-1 w-5/6 bg-zinc-800 rounded" />
            </div>
          </div>
          <div className="mt-2 text-[6px] text-zinc-600 flex justify-between select-none">
            <span>Template: Premium Minimalist</span>
            <span className="text-electric-blue font-bold">READY TO EXPORT</span>
          </div>
        </div>
      ),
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
      description:
        "A beautiful, responsive education portal offering course discovered navigation, lecture modules, and interactive certifications grids.",
      tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      features: [
        "Responsive grid layout adapts to Mobile, Tablet, and Desktop screens",
        "Interactive course playlists and lecture cards",
        "Hosted live on GitHub Pages for optimal fast content delivery",
      ],
      github: "https://github.com/karthik062004/elearningwebsite.github.io",
      demo: "https://karthik062004.github.io/elearningwebsite.github.io/",
      visualMockup: (
        <div className="absolute inset-0 bg-[#09090b] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-500 overflow-hidden">
          <div className="flex justify-between items-center bg-zinc-950 p-2 rounded border border-zinc-800 mb-2">
            <span className="text-zinc-200 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple" /> EdLearn
            </span>
            <span className="text-zinc-600">4 Classes enrolled</span>
          </div>
          <div className="grid grid-cols-3 gap-2 flex-1 items-stretch">
            <div className="border border-zinc-800 bg-zinc-950 p-1.5 rounded flex flex-col justify-between">
              <div className="h-1.5 w-6 bg-purple/30 rounded" />
              <div className="h-4 w-full bg-zinc-900 rounded border border-zinc-850 mt-1 flex items-center justify-center">
                <Play className="w-2 h-2 text-purple" />
              </div>
            </div>
            <div className="border border-zinc-800 bg-zinc-950 p-1.5 rounded flex flex-col justify-between">
              <div className="h-1.5 w-8 bg-zinc-800 rounded" />
              <div className="h-4 w-full bg-zinc-900 rounded border border-zinc-850 mt-1" />
            </div>
            <div className="border border-zinc-800 bg-zinc-950 p-1.5 rounded flex flex-col justify-between">
              <div className="h-1.5 w-10 bg-zinc-800 rounded" />
              <div className="h-4 w-full bg-zinc-900 rounded border border-zinc-850 mt-1" />
            </div>
          </div>
        </div>
      ),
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
      tag: "Premium Offline Utility",
      description:
        "A robust offline Android application built in Kotlin & Jetpack Compose. Converted a variety of formats (Word, PDF, Excel, HTML, Markdown, CSV, JSON, and Images) completely offline, utilizing advanced parsing engines, optical character recognition (OCR), and background workers.",
      tech: ["Kotlin", "Jetpack Compose", "Room DB", "WorkManager", "Google ML Kit (OCR)", "Apache POI", "PDFBox"],
      features: [
        "Offline formats conversion pipeline (Docx, PDF, XLSX, images, HTML, Markdown, CSV, JSON)",
        "Google ML Kit Text Recognition handler for OCR camera extraction",
        "Direct PDF modifications: Merging, splitting, watermarking, signing, and password encryption",
        "CoroutineWorker background processes logging progress to Room DB",
        "Built-in offline extractive summarizer using native tokenizers",
      ],
      github: "https://github.com/karthik062004/UniversalDocumentConverter",
      visualMockup: (
        <div className="absolute inset-0 bg-[#09090b] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-500 overflow-hidden">
          {/* Mobile Status Bar */}
          <div className="flex justify-between items-center text-[7px] text-zinc-400 select-none pb-1.5 border-b border-zinc-900">
            <span>12:30 PM</span>
            <span className="flex items-center gap-1">
              <span>5G</span>
              <span>100%</span>
            </span>
          </div>
          {/* Phone Content Screen */}
          <div className="flex-1 flex flex-col justify-between pt-2">
            <div className="p-2 border border-zinc-800 bg-zinc-950/80 rounded flex flex-col gap-1.5">
              <span className="text-zinc-200 font-bold text-[8px]">Convert: report.docx</span>
              <div className="flex justify-between items-center text-[7px] text-zinc-400 bg-zinc-900 p-1.5 rounded border border-zinc-800">
                <span>Output Format</span>
                <span className="text-electric-blue font-bold">PDF (.pdf)</span>
              </div>
            </div>
            {/* Conversion Progress */}
            <div className="p-2 border border-zinc-800 bg-[#00e5ff]/5 rounded mt-2">
              <div className="flex justify-between text-[7px] text-electric-blue mb-1 select-none">
                <span>Processing POI-PDFBox...</span>
                <span>88%</span>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-electric-blue to-purple h-full w-[88%]" />
              </div>
            </div>
          </div>
          <div className="text-[6px] text-zinc-600 flex justify-between select-none pt-1">
            <span>Status: Background Job</span>
            <span className="text-neon-green">OFFLINE ENG</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#070709] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-400 overflow-hidden">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-electric-blue font-bold flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5" /> AWS VPC Monitor
            </span>
            <span className="text-[7px] text-neon-green">EC2: RUNNING</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-2 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-[7px] text-zinc-500">CLOUDWATCH ALARM</div>
              <div className="text-zinc-200 font-bold">CPU &gt; 70% → SNS</div>
            </div>
            <div className="p-2 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-[7px] text-zinc-500">BASH LOG PARSER</div>
              <div className="text-electric-blue font-bold">300+ Requests</div>
            </div>
          </div>
          <div className="text-[6px] text-zinc-600 flex justify-between">
            <span>IAM Role → S3 Log Sync</span>
            <span>EBS Snapshots Active</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#070709] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-400 overflow-hidden">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-purple font-bold flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5" /> Serverless CDK Stack
            </span>
            <span className="text-[7px] text-electric-blue">FREE TIER</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>APIGW + Cognito</span>
              <span className="text-neon-green">AUTH OK</span>
            </div>
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>SQS → Lambda → SES</span>
              <span className="text-purple">EVENT BUS</span>
            </div>
          </div>
          <div className="text-[6px] text-zinc-600 flex justify-between">
            <span>DynamoDB + S3 Thumbnails</span>
            <span>X-Ray Tracing</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#070709] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-400 overflow-hidden">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-electric-blue font-bold">S3 File Converter</span>
            <span className="text-[7px] text-neon-green">BOTO3 READY</span>
          </div>
          <div className="p-2 border border-zinc-800 bg-zinc-950 rounded my-auto space-y-1">
            <div className="flex justify-between text-[7px]">
              <span>notes.txt → notes.pdf</span>
              <span className="text-electric-blue">ReportLab</span>
            </div>
            <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
              <div className="bg-electric-blue h-full w-full" />
            </div>
          </div>
          <div className="text-[6px] text-zinc-600 flex justify-between">
            <span>POST /upload • GET /download</span>
            <span>Dockerized</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#070709] p-3 flex flex-col justify-between font-mono text-[8px] text-zinc-400 overflow-hidden">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-zinc-200 font-bold">Elixir Resort Portal</span>
            <span className="text-[7px] text-purple">JWT RBAC</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-2 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-zinc-200 font-bold">Villa Suite</div>
              <div className="text-[7px] text-neon-green">Available</div>
            </div>
            <div className="p-2 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-zinc-200 font-bold">Admin Console</div>
              <div className="text-[7px] text-electric-blue">FastAPI ORM</div>
            </div>
          </div>
          <div className="text-[6px] text-zinc-600 flex justify-between">
            <span>Next.js App Router</span>
            <span>Booking Engine</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[9px] text-[#00ff66] overflow-hidden border border-[#00ff66]/20">
          {/* Hacker Terminal Title */}
          <div className="flex justify-between items-center border-b border-[#00ff66]/20 pb-1.5">
            <span className="flex items-center gap-1.5 text-xs text-[#00ff66] font-bold text-glow-green">
              <Shield className="w-3.5 h-3.5 text-[#00ff66]" /> DorkMaster
            </span>
            <span className="text-[7px] text-[#00ff66]/60">RULES: LOADED</span>
          </div>
          {/* OSINT Query Visualizer */}
          <div className="flex-1 flex flex-col justify-center gap-2">
            <div className="p-2 border border-[#00ff66]/20 bg-[#020d04] rounded">
              <div className="text-[7px] text-[#00ff66]/50">GENERATED QUERY:</div>
              <div className="text-[8px] break-all select-all font-bold">
                site:*.target.com filetype:sql "password" | "db_user"
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-1.5 border border-[#00ff66]/10 bg-black/60 rounded flex justify-between items-center">
                <span>Shodan Scan</span>
                <span className="text-[7px] bg-[#00ff66]/10 px-1 py-0.2 rounded">OK</span>
              </div>
              <div className="p-1.5 border border-[#00ff66]/10 bg-black/60 rounded flex justify-between items-center">
                <span>Risk score</span>
                <span className="text-yellow-400 font-bold">HIGH (8.4)</span>
              </div>
            </div>
          </div>
          <div className="text-[6px] text-[#00ff66]/40 flex justify-between select-none">
            <span>Zero-Scraping Policy active</span>
            <span>Target: target.com</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[8px] text-[#00ff66] overflow-hidden border border-[#00ff66]/20">
          <div className="flex justify-between items-center border-b border-[#00ff66]/20 pb-1.5">
            <span className="font-bold flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Nmap ML Analyzer
            </span>
            <span className="text-[7px] text-yellow-400">ANOMALY: 0.87</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="p-1.5 border border-[#00ff66]/20 bg-[#020d04] rounded flex justify-between">
              <span>Port 445 / 3389 Drift</span>
              <span className="text-red-400 font-bold">CRITICAL</span>
            </div>
            <div className="p-1.5 border border-[#00ff66]/10 bg-black/60 rounded flex justify-between">
              <span>Hybrid CVSS + RF Score</span>
              <span className="text-[#00ff66]">86 / 100</span>
            </div>
          </div>
          <div className="text-[6px] text-[#00ff66]/50 flex justify-between">
            <span>IsolationForest + RandomForest</span>
            <span>HTML / JSON / CSV</span>
          </div>
        </div>
      ),
    },

    // --- MACHINE LEARNING ---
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[9px] text-[#818cf8] overflow-hidden border border-[#818cf8]/20">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="flex items-center gap-1.5 text-xs text-[#818cf8] font-bold">
              <Brain className="w-3.5 h-3.5 text-[#818cf8]" /> AntiSpam AI
            </span>
            <span className="text-[7px] text-green-400 font-bold">ACCURACY: 98.7%</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2">
            <div className="p-2 border border-red-500/20 bg-red-950/20 rounded">
              <div className="text-[7px] text-red-400">EMAIL CLASSIFICATION: SPAM</div>
              <div className="text-[8px] text-zinc-300 truncate">
                "Urgent: Claim your $5000 Amazon Gift Card..."
              </div>
            </div>
            <div className="flex gap-1.5">
              <span className="bg-red-500/10 text-red-400 px-1 py-0.2 rounded border border-red-500/20">lottery ▲0.48</span>
              <span className="bg-red-500/10 text-red-400 px-1 py-0.2 rounded border border-red-500/20">claim ▲0.31</span>
            </div>
          </div>
          <div className="text-[6px] text-zinc-500">Inference: 12.4ms | Linear SVM</div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[8px] text-[#818cf8] overflow-hidden border border-[#818cf8]/20">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="font-bold flex items-center gap-1">
              <Brain className="w-3.5 h-3.5" /> Shanks Core
            </span>
            <span className="text-[7px] text-neon-green">3-TIER AUTH</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>Cognitive Memory</span>
              <span className="text-electric-blue">SQLite Synced</span>
            </div>
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>Sandbox Execution</span>
              <span className="text-purple">ISOLATED</span>
            </div>
          </div>
          <div className="text-[6px] text-zinc-500 flex justify-between">
            <span>STT / TTS + Wake Word</span>
            <span>FastAPI WS</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[8px] text-electric-blue overflow-hidden border border-electric-blue/20">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="font-bold">Luffy AI HUD</span>
            <span className="text-[7px] text-neon-green">GEMINI CONNECTED</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-[7px] text-zinc-500">CPU / RAM</div>
              <div className="text-zinc-200 font-bold">Live Telemetry</div>
            </div>
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded">
              <div className="text-[7px] text-zinc-500">NETWORK</div>
              <div className="text-electric-blue font-bold">Active Nodes</div>
            </div>
          </div>
          <div className="text-[6px] text-zinc-500 flex justify-between">
            <span>React + Express API</span>
            <span>Port 3001</span>
          </div>
        </div>
      ),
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
      visualMockup: (
        <div className="absolute inset-0 bg-[#050505] p-3 flex flex-col justify-between font-mono text-[8px] text-neon-green overflow-hidden border border-neon-green/20">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="font-bold">Kodagu GeoAI</span>
            <span className="text-[7px] text-electric-blue">2062-D HYBRID</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>Dense Forest / Plantation</span>
              <span className="text-neon-green">GRAD-CAM</span>
            </div>
            <div className="p-1.5 border border-zinc-800 bg-zinc-950 rounded flex justify-between">
              <span>Temporal Change Map</span>
              <span className="text-purple">Sentinel-2</span>
            </div>
          </div>
          <div className="text-[6px] text-zinc-500 flex justify-between">
            <span>PyTorch + Random Forest</span>
            <span>5 Land Classes</span>
          </div>
        </div>
      ),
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
                  {/* Top graphic block */}
                  <div className="h-48 relative border-b border-zinc-800/80 overflow-hidden">
                    {project.visualMockup}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090e] via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none" />

                    {/* Project tag badge */}
                    {project.tag && (
                      <span className="absolute top-3 left-3 bg-[#08080c]/95 border border-zinc-800 text-[10px] text-zinc-200 font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 select-none">
                        <Sparkles className="w-3 h-3 text-neon-green" />
                        {project.tag}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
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
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Panel container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#0a0a0c] border border-zinc-800 rounded-xl shadow-2xl p-6 md:p-8 z-10 max-h-[85vh] overflow-y-auto space-y-6"
            >
              {/* Header */}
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

              {/* Problem / Solution Grid */}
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

              {/* Architecture details */}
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

              {/* Full list of key features */}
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

              {/* Footer Actions */}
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

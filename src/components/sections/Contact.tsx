"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";
import confetti from "canvas-confetti";
import Card3D from "../ui/Card3D";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success?: string; error?: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({ success: data.success });
        setFormData({ name: "", email: "", message: "" });
        
        // Launch premium confetti spray
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#39ff14", "#00e5ff", "#bd00ff"],
        });
      } else {
        setStatus({ error: data.error });
      }
    } catch (err) {
      setStatus({ error: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Visual background lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-900 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neon-green">
            <span>06 //</span>
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Contact Me
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-neon-green to-electric-blue" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-zinc-100">Let's build security-first intelligence systems.</h3>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                Have a project idea, security query, or interesting role? Send a message and let's collaborate.
              </p>
            </div>

            {/* Info Items List */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900/40 text-electric-blue flex items-center justify-center group-hover:border-electric-blue/40 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">EMAIL</p>
                  <a
                    href="mailto:karthikgowda8025@gmail.com"
                    className="text-sm text-zinc-300 hover:text-white hoverable font-medium"
                  >
                    karthikgowda8025@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900/40 text-purple flex items-center justify-center group-hover:border-purple/40 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">PHONE</p>
                  <span className="text-sm text-zinc-300 font-medium">+91 9036590389</span>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900/40 text-neon-green flex items-center justify-center group-hover:border-neon-green/40 transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">LOCATION</p>
                  <span className="text-sm text-zinc-300 font-medium">Virajpet, Karnataka, India</span>
                </div>
              </div>
            </div>

            {/* Interactive map locator mockup */}
            <div className="p-4 rounded-xl border border-zinc-850 bg-zinc-950/40 relative overflow-hidden h-36 font-mono text-[9px] text-zinc-500 select-none">
              <div className="absolute inset-0 grid-bg opacity-15" />
              {/* Radar locator sweep */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-zinc-900/50 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-zinc-900 flex items-center justify-center" />
                {/* Ping center dot */}
                <span className="absolute top-[48%] left-[48%] w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#39ff14] animate-ping" />
                <span className="absolute top-[48%] left-[48%] w-2 h-2 rounded-full bg-neon-green" />
              </div>
              <div className="absolute bottom-3 left-3 flex flex-col">
                <span className="text-zinc-400 font-bold">LAT: 12.1852° N</span>
                <span>LNG: 75.8037° E</span>
              </div>
              <div className="absolute top-3 right-3 text-neon-green text-[8px] flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                GPS LOCK: SECURE
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <Card3D>
              <div className="glass-card p-6 md:p-8 rounded-xl border border-zinc-800 bg-zinc-950/20 relative">
                {/* Custom glowing accent border on top */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-green via-electric-blue to-purple" />
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono text-zinc-400 uppercase">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-lg text-sm text-zinc-100 placeholder-zinc-600 glass-input border border-zinc-850 focus:border-electric-blue focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] outline-none transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-mono text-zinc-400 uppercase">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg text-sm text-zinc-100 placeholder-zinc-600 glass-input border border-zinc-850 focus:border-electric-blue focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] outline-none transition-all"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-mono text-zinc-400 uppercase">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-lg text-sm text-zinc-100 placeholder-zinc-600 glass-input border border-zinc-850 focus:border-electric-blue focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Status feedback alerts */}
                  <AnimatePresence>
                    {status?.success && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-lg bg-green-950/30 border border-green-800 text-green-300 text-xs flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                        <span>{status.success}</span>
                      </motion.div>
                    )}
                    {status?.error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-lg bg-red-950/30 border border-red-850 text-red-300 text-xs flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{status.error}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit Button */}
                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full py-3 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer hoverable disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-zinc-950 border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </Card3D>
          </div>

        </div>

      </div>
    </section>
  );
}

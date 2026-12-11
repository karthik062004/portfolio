"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Copy, Check } from "lucide-react";
import confetti from "canvas-confetti";
import Card3D from "../ui/Card3D";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ success?: string; error?: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("karthikgowda8025@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.useClientRelay) {
        // Fallback to FormSubmit client-side relay directly to Karthik's Gmail
        const relayRes = await fetch("https://formsubmit.co/ajax/karthikgowda8025@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            message: payload.message,
            _subject: `Portfolio Contact from ${payload.name}`,
            _replyto: payload.email,
            _template: "table",
          }),
        });

        const relayData = await relayRes.json().catch(() => ({}));
        if (relayRes.ok && (relayData.success === "true" || relayData.success === true)) {
          setStatus({ success: "Your message has been sent directly to Karthik!" });
          setFormData({ name: "", email: "", message: "" });
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#39ff14", "#00e5ff", "#bd00ff"],
          });
        } else {
          setStatus({
            error: "Could not reach mail relay. Click below to send directly via your email app.",
          });
        }
        return;
      }

      if (res.ok && data.success) {
        setStatus({ success: data.success });
        setFormData({ name: "", email: "", message: "" });

        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#39ff14", "#00e5ff", "#bd00ff"],
        });
      } else {
        setStatus({ error: data.error || "Failed to send message." });
      }
    } catch {
      setStatus({ error: "Network error. Please use your email app or try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-neon-green tracking-widest uppercase">
            <span>06 //</span>
            <span>Get In Touch</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-white">
              Contact Me
            </h2>
            <p className="text-xs font-mono text-zinc-500">
              Direct response within 24 hours
            </p>
          </div>
          <div className="h-[2px] w-24 bg-gradient-to-r from-neon-green via-electric-blue to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
                Let&apos;s build security-first &amp; cloud-ready systems.
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Have a software engineering role, cloud architecture project, or security query? Reach out directly.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="glass-card p-4 rounded-2xl border border-zinc-800/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl border border-zinc-800 bg-zinc-900 text-electric-blue flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-zinc-500">EMAIL</p>
                    <a
                      href="mailto:karthikgowda8025@gmail.com"
                      className="text-xs sm:text-sm text-zinc-200 hover:text-white hoverable font-medium truncate block"
                    >
                      karthikgowda8025@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-[10px] font-mono text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                  title="Copy Email"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-neon-green" />
                      <span className="text-neon-green">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="glass-card p-4 rounded-2xl border border-zinc-800/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-zinc-800 bg-zinc-900 text-purple flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">PHONE</p>
                  <span className="text-xs sm:text-sm text-zinc-200 font-medium">+91 9036590389</span>
                </div>
              </div>

              <div className="glass-card p-4 rounded-2xl border border-zinc-800/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-zinc-800 bg-zinc-900 text-neon-green flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">LOCATION</p>
                  <span className="text-xs sm:text-sm text-zinc-200 font-medium">
                    Virajpet / Mysore, Karnataka, India
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive map locator mockup */}
            <div className="p-4 rounded-2xl border border-zinc-800 bg-[#08080c] relative overflow-hidden h-36 font-mono text-[9px] text-zinc-500 select-none">
              <div className="absolute inset-0 dot-bg opacity-40" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-zinc-800 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center" />
                <span className="absolute top-[48%] left-[48%] w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#39ff14] animate-ping" />
                <span className="absolute top-[48%] left-[48%] w-2 h-2 rounded-full bg-neon-green" />
              </div>
              <div className="absolute bottom-3 left-3 flex flex-col">
                <span className="text-zinc-300 font-bold">LAT: 12.1852° N</span>
                <span>LNG: 75.8037° E</span>
              </div>
              <div className="absolute top-3 right-3 text-neon-green text-[8px] flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                SIGNAL LOCKED
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <Card3D>
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-zinc-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-green via-electric-blue to-purple" />

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter Your Name"
                        className="w-full px-4 py-3 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 glass-input outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@example.com"
                        className="w-full px-4 py-3 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 glass-input outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about the project, role, or opportunity..."
                      className="w-full px-4 py-3 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 glass-input outline-none resize-none"
                    />
                  </div>

                  <AnimatePresence>
                    {status?.success && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-xl bg-green-950/30 border border-green-800 text-green-300 text-xs flex items-center gap-2"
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
                        className="p-4 rounded-xl bg-red-950/30 border border-red-800 text-red-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                          <span>{status.error}</span>
                        </div>
                        <a
                          href={`mailto:karthikgowda8025@gmail.com?subject=${encodeURIComponent(
                            `Portfolio Contact from ${formData.name || "Visitor"}`
                          )}&body=${encodeURIComponent(
                            `From: ${formData.name} (${formData.email})\n\n${formData.message}`
                          )}`}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-100 hover:bg-zinc-800 font-mono text-[11px] w-fit shrink-0"
                        >
                          Open Email App
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-zinc-100 text-zinc-950 hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-all font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer hoverable disabled:opacity-50 disabled:cursor-not-allowed"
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

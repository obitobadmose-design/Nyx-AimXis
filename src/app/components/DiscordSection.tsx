"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Users,
  HeadphonesIcon,
  Globe,
  Gamepad2,
  ChevronRight,
  Loader2,
  Ticket,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useToast } from "./Toast";

export default function DiscordSection() {
  const { showToast } = useToast();
  const [ticketModal, setTicketModal] = useState(false);
  const [quickForm, setQuickForm] = useState({
    name: "",
    email: "",
    discord: "",
    service: "",
    message: "",
  });
  const [quickSubmitting, setQuickSubmitting] = useState(false);

  const openTicketModal = () => {
    setTicketModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeTicketModal = () => {
    setTicketModal(false);
    document.body.style.overflow = "";
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickForm.name.trim() || !quickForm.email.trim() || !quickForm.message.trim()) {
      showToast("error", "Missing Fields", "Please fill in all required fields.");
      return;
    }

    setQuickSubmitting(true);
    try {
      const res = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quickForm),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");

      showToast(
        "success",
        "Ticket Created!",
        `Ticket ID: ${data.ticketId}. We'll reach out on Discord soon.`
      );
      setQuickForm({ name: "", email: "", discord: "", service: "", message: "" });
      closeTicketModal();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      showToast("error", "Submission Failed", msg);
    } finally {
      setQuickSubmitting(false);
    }
  };

  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
              Community
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
              Join Our{" "}
              <span className="gradient-text">Discord</span> Community
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Connect with thousands of gamers, get instant support, and be
              part of a community that&apos;s passionate about performance.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                {
                  icon: Users,
                  label: "5,000+ Members",
                  desc: "Growing community",
                },
                {
                  icon: HeadphonesIcon,
                  label: "24/7 Support",
                  desc: "We're here to help",
                },
                {
                  icon: Globe,
                  label: "Global Community",
                  desc: "Gamers worldwide",
                },
                {
                  icon: Gamepad2,
                  label: "Gaming Events",
                  desc: "Tournaments & giveaways",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-light rounded-xl p-4 flex items-start gap-3"
                >
                  <item.icon className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {item.label}
                    </div>
                    <div className="text-xs text-gray-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://discord.gg/qGFmn2FRZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/25"
              >
                <MessageCircle className="w-5 h-5" />
                Join Discord
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={openTicketModal}
                className="inline-flex items-center gap-2 px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-full transition-all duration-200 cursor-pointer"
              >
                <HeadphonesIcon className="w-5 h-5" />
                Open Support Ticket
              </button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="hidden lg:block">
            <div className="relative">
              <div className="w-96 h-96 rounded-full bg-purple-500/10 blur-[120px] absolute -bottom-20 -left-20 pointer-events-none" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass rounded-3xl p-8 relative"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white">
                      AimXis Community
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                      2,342 Online
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { channel: "#general", online: "1,204" },
                    { channel: "#support", online: "456" },
                    { channel: "#optimization", online: "342" },
                    { channel: "#game-setups", online: "234" },
                    { channel: "#announcements", online: "106" },
                  ].map((ch) => (
                    <div
                      key={ch.channel}
                      className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gray-500" />
                        <span className="text-sm text-gray-300">
                          {ch.channel}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {ch.online}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-purple-500/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-sm font-bold text-white">
                    Y
                  </div>
                  <div className="flex-1">
                    <div className="h-8 rounded-lg bg-white/5 flex items-center px-3">
                      <span className="text-xs text-gray-500">
                        Message the community...
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {ticketModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeTicketModal}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative glass rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white">
                    Open Support Ticket
                  </h3>
                  <p className="text-xs text-gray-400">
                    We&apos;ll respond via Discord
                  </p>
                </div>
              </div>
              <button
                onClick={closeTicketModal}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleQuickSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={quickForm.name}
                    onChange={(e) =>
                      setQuickForm({ ...quickForm, name: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={quickForm.email}
                    onChange={(e) =>
                      setQuickForm({ ...quickForm, email: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Discord Username
                </label>
                <input
                  type="text"
                  value={quickForm.discord}
                  onChange={(e) =>
                    setQuickForm({ ...quickForm, discord: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  placeholder="username"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Service
                </label>
                <select
                  value={quickForm.service}
                  onChange={(e) =>
                    setQuickForm({ ...quickForm, service: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                >
                  <option value="" className="bg-surface">Not specified</option>
                  {["Gaming Optimization","FPS Boost Package","Windows Optimization","Input Delay Reduction","Streaming Optimization","PC Performance Audit","Custom Package"].map((s) => (
                    <option key={s} value={s} className="bg-surface">{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={quickForm.message}
                  onChange={(e) =>
                    setQuickForm({ ...quickForm, message: e.target.value })
                  }
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                  placeholder="Brief description of your issue..."
                />
              </div>

              <button
                type="submit"
                disabled={quickSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm transition-all duration-200 cursor-pointer"
              >
                {quickSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    Submit Ticket
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
}

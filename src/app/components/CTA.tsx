"use client";

import { motion } from "framer-motion";
import { ChevronRight, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-purple-900/5 to-transparent pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Ready To Maximize{" "}
            <span className="gradient-text">Your Performance?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Join thousands of competitive gamers who have already transformed
            their gaming experience. Start your optimization journey today.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/25 animate-glow"
            >
              Get Started Today
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="https://discord.gg/qGFmn2FRZ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-full transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Join Discord
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

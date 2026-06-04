"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function GuaranteeSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/5 pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Our{" "}
            <span className="gradient-text">Promise</span> to You
          </h2>

          <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-400/5 pointer-events-none" />

            <p className="text-xl md:text-2xl text-white font-heading font-semibold leading-relaxed mb-4">
              We don&apos;t sell promises — we deliver results.
            </p>

            <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              If you don&apos;t see a noticeable difference after our
              optimization service, we&apos;ll personally review your case and,
              if eligible, provide a full refund. That&apos;s our commitment to
              you.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {["100% Satisfaction", "Risk-Free Guarantee", "Premium Support"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-light text-sm text-purple-300"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Clock, Zap, Gauge } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  {
    label: "Aim Precision",
    before: "Inconsistent",
    after: "Sharp & Precise",
    unit: "",
    improvement: "+85%",
    color: "from-green-400 to-emerald-500",
  },
  {
    label: "System Responsiveness",
    before: "Sluggish",
    after: "Instant",
    unit: "",
    improvement: "+92%",
    color: "from-purple-400 to-purple-600",
  },
  {
    label: "Input Delay",
    before: "High",
    after: "Minimal",
    unit: "",
    improvement: "-78%",
    color: "from-cyan-400 to-blue-500",
  },
  {
    label: "Gameplay Stability",
    before: "Unstable",
    after: "Buttery Smooth",
    unit: "",
    improvement: "+95%",
    color: "from-pink-400 to-rose-500",
  },
];

export default function PerformanceResults() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            Real Results
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Performance{" "}
            <span className="gradient-text">Improvements</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Real data from real optimizations. See the difference our services
            make.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-lg font-bold text-white">
                  {stat.label}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    stat.improvement.startsWith("+")
                      ? "bg-green-500/10 text-green-400"
                      : "bg-purple-500/10 text-purple-400"
                  }`}
                >
                  {stat.improvement.startsWith("+") ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {stat.improvement}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="glass-light rounded-xl p-4 text-center">
                  <div className="text-xs text-gray-400 mb-1">Before</div>
                  <div className="font-heading text-lg font-bold text-red-400">
                    {stat.before}
                  </div>
                </div>
                <div className="glass-light rounded-xl p-4 text-center">
                  <div className="text-xs text-gray-400 mb-1">After</div>
                  <div className="font-heading text-lg font-bold text-green-400">
                    {stat.after}
                  </div>
                </div>
              </div>

              <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-500/50 to-red-500"
                  initial={{ width: "100%" }}
                  whileInView={{ width: "30%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
                <motion.div
                  className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${stat.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: "90%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Before</span>
                <span>After</span>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-12">
          <div className="glass rounded-2xl p-8 text-center">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <Zap className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-white">
                  20,000+
                </div>
                <div className="text-sm text-gray-400">Games Optimized</div>
              </div>
              <div>
                <Gauge className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-white">
                  99.9%
                </div>
                <div className="text-sm text-gray-400">Satisfaction Rate</div>
              </div>
              <div>
                <Clock className="w-8 h-8 text-green-400 mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-white">
                  &lt; 24hrs
                </div>
                <div className="text-sm text-gray-400">Avg. Delivery</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

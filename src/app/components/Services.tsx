"use client";

import { motion } from "framer-motion";
import {
  Gamepad2,
  Zap,
  Monitor,
  Gauge,
  Radio,
  Search,
  Sparkles,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: Gamepad2,
    title: "Gaming Optimization",
    description:
      "Comprehensive gaming optimization tailored to your system. We fine-tune every setting for maximum performance and visual quality.",
    benefits: ["Custom game configs", "GPU optimization", "DirectX tweaks"],
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Zap,
    title: "FPS Boost Package",
    description:
      "Unlock your system's true potential. Our FPS boost package delivers significant frame rate improvements across all your favorite games.",
    benefits: ["+50-300% FPS gain", "Stable frame times", "Low latency mode"],
    color: "from-cyan-400 to-purple-500",
  },
  {
    icon: Monitor,
    title: "Windows Optimization",
    description:
      "Strip away bloatware and background processes. A clean, lean Windows installation optimized purely for gaming performance.",
    benefits: ["Bloatware removal", "Service optimization", "Power plan tuning"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Gauge,
    title: "Input Delay Reduction",
    description:
      "Minimize system latency from click to action. Every millisecond counts in competitive gaming, and we eliminate them all.",
    benefits: ["Mouse latency fix", "Keyboard response", "Network tweaks"],
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Radio,
    title: "Streaming Optimization",
    description:
      "Optimize your system for smooth streaming without sacrificing gaming performance. Perfect for content creators and streamers.",
    benefits: ["OBS optimization", "Bitrate tuning", "Dual PC setup"],
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Search,
    title: "PC Performance Audit",
    description:
      "Complete system analysis identifying bottlenecks, hardware issues, and optimization opportunities. Detailed performance report included.",
    benefits: ["Hardware analysis", "Benchmark testing", "Thermal check"],
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Sparkles,
    title: "Custom Performance Package",
    description:
      "Tailor-made optimization solution designed specifically for your unique setup, games, and performance goals.",
    benefits: ["Personalized setup", "Ongoing support", "Monthly checkups"],
    color: "from-purple-500 to-cyan-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Premium{" "}
            <span className="gradient-text">Gaming Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Comprehensive optimization services designed to give you the
            competitive edge. Every service is hand-crafted for peak performance.
          </p>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative"
              >
                <div className="glass-light rounded-2xl p-6 h-full transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl hover:shadow-purple-500/10 relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
                  />

                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-2 text-xs text-gray-300"
                      >
                        <div className="w-1 h-1 rounded-full bg-purple-400" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, IndianRupee, DollarSign } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const plans = [
  {
    name: "Sensi",
    priceInr: 799,
    priceUsd: 9.99,
    description:
      "Professional sensitivity calibration and gameplay optimization designed to improve precision, consistency, control, and overall competitive performance.",
    popular: false,
    service: "Sensi",
    features: [
      "Advanced Sensitivity Tuning",
      "Aim Consistency Improvements",
      "Device-Specific Calibration",
      "Control Optimization",
      "Performance Recommendations",
      "Discord Support",
    ],
  },
  {
    name: "Optimization",
    priceInr: 999,
    priceUsd: 11.99,
    description:
      "Complete system and gaming performance optimization focused on maximizing responsiveness, stability, frame consistency, and competitive readiness.",
    popular: true,
    service: "Optimization",
    features: [
      "Advanced System Optimization",
      "FPS Improvements",
      "Latency Reduction",
      "Input Optimization",
      "Windows Performance Tweaks",
      "Discord Support",
    ],
  },
  {
    name: "Sensi + Optimization",
    priceInr: 1699,
    priceUsd: 19.99,
    description:
      "The ultimate package combining professional sensitivity tuning and full performance optimization for the best overall gaming experience.",
    popular: false,
    service: "Sensi + Optimization",
    features: [
      "Everything in Sensi",
      "Everything in Optimization",
      "Priority Support",
      "Advanced Performance Tweaks",
      "Custom Configuration",
      "Complete Competitive Setup",
    ],
  },
];

type Currency = "INR" | "USD";

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("INR");

  const handleGetStarted = (service: string) => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("selectedService", service);
    }
    const el = document.querySelector("#contact");
    el?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const select = document.querySelector<HTMLSelectElement>("#service-select");
      select?.focus();
    }, 800);
  };

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Simple,{" "}
            <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your needs. All plans include our
            satisfaction guarantee.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="flex justify-center mb-12">
          <div className="glass inline-flex items-center gap-1 p-1.5 rounded-full">
            <button
              onClick={() => setCurrency("INR")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                currency === "INR"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <IndianRupee className="w-4 h-4" />
              INR
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                currency === "USD"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <DollarSign className="w-4 h-4" />
              USD
            </button>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const price =
              currency === "INR"
                ? `₹${plan.priceInr.toLocaleString("en-IN")}`
                : `$${plan.priceUsd.toFixed(2)}`;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-2xl transition-all duration-300 hover:translate-y-[-4px] ${
                  plan.popular
                    ? "glass border-2 border-purple-500 shadow-xl shadow-purple-500/10 scale-105 md:scale-110"
                    : "glass-light"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-bold rounded-full whitespace-nowrap">
                      <Zap className="w-3 h-3" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="font-heading text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mb-8">
                    <motion.span
                      key={price}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-4xl font-bold text-white"
                    >
                      {price}
                    </motion.span>
                    {currency === "INR" && (
                      <span className="text-gray-400 text-sm ml-2">/once</span>
                    )}
                    {currency === "USD" && (
                      <span className="text-gray-400 text-sm ml-2">/once</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleGetStarted(plan.service)}
                    className={`block w-full text-center py-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer ${
                      plan.popular
                        ? "bg-purple-600 hover:bg-purple-500 text-white hover:shadow-lg hover:shadow-purple-500/25"
                        : "glass hover:bg-white/10 text-white"
                    }`}
                  >
                    Get Started
                  </button>

                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-300"
                      >
                        <Check className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Check, X } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  { name: "Sensitivity Calibration", sensi: true, opt: false, combo: true },
  { name: "System Optimization", sensi: false, opt: true, combo: true },
  { name: "FPS Improvements", sensi: false, opt: true, combo: true },
  { name: "Input Optimization", sensi: false, opt: true, combo: true },
  { name: "Performance Tweaks", sensi: false, opt: true, combo: true },
  { name: "Priority Support", sensi: false, opt: false, combo: true },
  { name: "Custom Configuration", sensi: false, opt: false, combo: true },
];

export default function ComparisonTable() {
  return (
    <section className="relative py-24 bg-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            Comparison
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Find Your Perfect{" "}
            <span className="gradient-text">Plan</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="glass rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-500/10">
                    <th className="text-left px-6 py-5 font-heading text-sm font-bold text-white">
                      Features
                    </th>
                    <th className="px-6 py-5 text-center font-heading text-sm font-bold text-white">
                      Sensi
                    </th>
                    <th className="px-6 py-5 text-center font-heading text-sm font-bold text-purple-400 bg-purple-500/5">
                      Optimization
                    </th>
                    <th className="px-6 py-5 text-center font-heading text-sm font-bold text-white">
                      Sensi + Optimization
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, index) => (
                    <tr
                      key={feature.name}
                      className={`border-b border-purple-500/5 transition-colors hover:bg-white/5 ${
                        index % 2 === 0 ? "bg-white/[0.02]" : ""
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-300">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.sensi ? (
                          <Check className="w-4 h-4 text-purple-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-600 mx-auto" />
                        )}
                      </td>
                      <td className="px-6 py-4 text-center bg-purple-500/5">
                        {feature.opt ? (
                          <Check className="w-4 h-4 text-purple-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-600 mx-auto" />
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.combo ? (
                          <Check className="w-4 h-4 text-purple-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-600 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

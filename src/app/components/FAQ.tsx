"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    question: "How long does optimization take?",
    answer:
      "Most optimizations are completed within 24-48 hours. The exact time depends on the package you choose and your system's configuration. Our Starter package can be done in as little as 2-4 hours, while the Elite package typically takes 24-48 hours for thorough optimization.",
  },
  {
    question: "Is it safe?",
    answer:
      "Absolutely. We use only safe, reversible methods. Every change we make is documented and can be rolled back. We never modify hardware components or overclock beyond safe limits. Our team has performed over 10,000 optimizations with zero permanent issues.",
  },
  {
    question: "Will I gain more FPS?",
    answer:
      "Yes, most clients see significant FPS improvements. Results vary based on your current setup, but typical gains range from 50-300% depending on the game and package. Our FPS Boost Package is specifically designed to maximize frame rates.",
  },
  {
    question: "Do I need Discord?",
    answer:
      "While not strictly required, we highly recommend joining our Discord. It's where we provide support, share optimization files, and communicate with clients. Most of our services include Discord-based delivery and support.",
  },
  {
    question: "What games are supported?",
    answer:
      "We support all major PC games including Valorant, CS2, Fortnite, Call of Duty, Apex Legends, Overwatch 2, Rainbow Six Siege, Minecraft, and hundreds more. If you play it, we can optimize it.",
  },
  {
    question: "How do I book a service?",
    answer:
      "Simply fill out our contact form or join our Discord and open a support ticket. We'll discuss your needs, recommend the best package, and get started. Payment is processed securely before work begins.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Got questions? We&apos;ve got answers. Can&apos;t find what you&apos;re
            looking for? Reach out on Discord.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="glass rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-heading font-semibold text-white pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

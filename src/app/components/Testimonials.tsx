"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Kai",
    role: "Competitive Valorant Player",
    avatar: "https://i.pravatar.cc/150?u=kai",
    rating: 5,
    text: "My FPS went from 140 to over 300 in Valorant. The input delay reduction alone made me rank up twice. Absolutely worth it.",
  },
  {
    name: "Nova",
    role: "Twitch Streamer",
    avatar: "https://i.pravatar.cc/150?u=nova",
    rating: 5,
    text: "Streaming optimization was a game-changer. My stream is now buttery smooth while maintaining 240+ FPS in-game. Highly recommended!",
  },
  {
    name: "Rex",
    role: "CS2 Player",
    avatar: "https://i.pravatar.cc/150?u=rex",
    rating: 5,
    text: "The Windows optimization service removed so much bloatware I didn't know I had. Boot times are faster and games run significantly better.",
  },
  {
    name: "Luna",
    role: "Warzone Enthusiast",
    avatar: "https://i.pravatar.cc/150?u=luna",
    rating: 4,
    text: "Noticed an immediate difference after the optimization. Warzone went from stuttery to completely smooth. The team was super professional.",
  },
  {
    name: "Echo",
    role: "Professional Esports Coach",
    avatar: "https://i.pravatar.cc/150?u=echo",
    rating: 5,
    text: "I recommend AimXis to all my students. The performance audit is incredibly thorough and the results speak for themselves.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="relative py-24 lg:py-32 bg-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            What Our{" "}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied gamers who have transformed their
            gaming experience.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="glass rounded-2xl p-8 md:p-10"
              >
                <Quote className="w-8 h-8 text-purple-400/30 mb-4" />

                <p className="text-lg text-gray-200 leading-relaxed mb-8">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[current].avatar}
                      alt={testimonials[current].name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/30"
                    />
                    <div>
                      <div className="font-semibold text-white">
                        {testimonials[current].name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {testimonials[current].role}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-purple-400 text-purple-400"
                        />
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={goPrev}
                className="p-2 rounded-full glass hover:bg-white/10 text-gray-300 hover:text-white transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === current
                        ? "bg-purple-400 w-6"
                        : "bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                className="p-2 rounded-full glass hover:bg-white/10 text-gray-300 hover:text-white transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

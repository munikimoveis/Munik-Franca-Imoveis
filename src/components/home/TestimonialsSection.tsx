"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { MOCK_TESTIMONIALS } from "@/lib/mock-data";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const testimonials = MOCK_TESTIMONIALS.filter((t) => t.is_active);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  }, [testimonials.length]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(goToNext, 6000);
    return () => clearInterval(timer);
  }, [goToNext]);

  const current = testimonials[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="section-padding bg-dark-950">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.3em] text-gold-600 uppercase mb-4">
            Depoimentos
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            O Que Nossos Clientes{" "}
            <span className="text-gold-gradient">Dizem</span>
          </h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Quote icon */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                <Quote size={18} className="text-gold-500" />
              </div>
            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-8 md:p-12 pt-12 min-h-[280px] flex items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="text-center"
                >
                  {/* Stars */}
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {Array.from({ length: current.rating }, (_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-gold-400 fill-gold-400"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-base md:text-lg text-dark-200 leading-relaxed mb-8 italic">
                    &ldquo;{current.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div>
                    {/* Avatar initials */}
                    <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-3">
                      <span className="text-gold-400 font-semibold text-sm">
                        {current.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <p className="font-semibold text-white">{current.name}</p>
                    {current.role && (
                      <p className="text-sm text-gold-600 mt-1">
                        {current.role}
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-gold-400 hover:border-gold-700/50 transition-all"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-gold-400 hover:border-gold-700/50 transition-all"
              aria-label="Próximo depoimento"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${
                    index === currentIndex
                      ? "w-8 bg-gold-500"
                      : "bg-dark-600 hover:bg-dark-400"
                  }
                `}
                aria-label={`Depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

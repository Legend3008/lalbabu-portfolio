"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
      <SectionHeading title="Testimonials" subtitle="What people say" />

      <div
        className="mt-12 relative max-w-4xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <GlassCard className="w-full p-8 md:p-12 relative">
                <span className="absolute top-6 left-6 text-6xl text-blue-500/10 font-serif leading-none select-none">
                  "
                </span>
                
                <div className="relative z-10">
                  <p className="text-lg md:text-xl text-gray-300 italic leading-relaxed mb-8 text-center px-4 md:px-12">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  
                  <div className="flex flex-col items-center justify-center">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />
                    <h4 className="text-white font-semibold text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-gray-400 mt-1">
                      {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                    </p>
                    
                    <div className="flex gap-1 mt-3 text-yellow-400 text-sm">
                      {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-6 mt-8 relative z-20">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors border border-white/10"
            aria-label="Previous testimonial"
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  idx === currentIndex
                    ? "bg-blue-500 w-6"
                    : "bg-white/20 hover:bg-white/40"
                )}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
          
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors border border-white/10"
            aria-label="Next testimonial"
          >
            <HiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

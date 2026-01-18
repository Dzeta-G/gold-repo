"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/helpers/cn";

export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface AnimatedTestimonialsProps {
  testimonials: Testimonial[];
  className?: string;
}

export const AnimatedTestimonials = ({
  testimonials,
  className,
}: AnimatedTestimonialsProps) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className={cn("relative h-[40rem] overflow-hidden", className)}>
      <AnimatePresence mode="wait">
        {testimonials.map((testimonial, idx) => {
          if (idx !== active) return null;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
              <div className="max-w-3xl mx-auto text-center">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100 mb-8"
                >
                  &quot;{testimonial.quote}&quot;
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center justify-center gap-4"
                >
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-stone-900 dark:text-stone-100">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      {testimonial.designation}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={cn(
              "h-2 rounded-full transition-all",
              idx === active
                ? "w-8 bg-stone-900 dark:bg-stone-100"
                : "w-2 bg-stone-300 dark:bg-stone-700"
            )}
          />
        ))}
      </div>
    </div>
  );
};

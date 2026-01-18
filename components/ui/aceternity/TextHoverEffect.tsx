"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";

export const TextHoverEffect = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "flex space-x-1 my-6",
        className
      )}
    >
      {text.split("").map((char, idx) => (
        <motion.span
          key={idx}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          className={cn(
            "relative inline-block text-5xl md:text-7xl font-bold text-stone-900 dark:text-stone-50 transition-colors duration-300",
            hoveredIndex !== null && hoveredIndex !== idx && "opacity-30"
          )}
          initial={{ y: 0 }}
          animate={{
            y: hoveredIndex === idx ? -20 : 0,
            color: hoveredIndex === idx ? "#1c1917" : undefined,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";

export const ColourfulText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const colors = [
    "from-stone-900 via-stone-600 to-stone-900",
    "dark:from-stone-50 dark:via-stone-400 dark:to-stone-50",
  ];

  return (
    <span className={cn("relative inline-block", className)}>
      <motion.span
        className="relative inline-block bg-gradient-to-r bg-clip-text text-transparent"
        style={{
          backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {text}
      </motion.span>
      <span className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-600 to-stone-900 dark:from-stone-50 dark:via-stone-400 dark:to-stone-50 bg-clip-text text-transparent opacity-0">
        {text}
      </span>
    </span>
  );
};

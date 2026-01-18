"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";

type HoverBorderGradientProps = {
  children: React.ReactNode;
  containerClassName?: string;
  borderClassName?: string;
  className?: string;
  as?: React.ElementType;
};

export const HoverBorderGradient = ({
  children,
  containerClassName,
  borderClassName,
  className,
  as,
}: HoverBorderGradientProps) => {
  const [hovered, setHovered] = useState(false);
  const Component = as || "div";

  return (
    <Component
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex items-center justify-center rounded-lg bg-white dark:bg-stone-900 p-4 transition-colors",
        containerClassName
      )}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-lg bg-gradient-to-r from-stone-900 via-stone-600 to-stone-900 opacity-0 blur transition-opacity duration-300",
          hovered && "opacity-100",
          borderClassName
        )}
      />
      <div
        className={cn(
          "relative z-10 rounded-lg bg-white dark:bg-stone-900 px-4 py-2",
          className
        )}
      >
        {children}
      </div>
    </Component>
  );
};

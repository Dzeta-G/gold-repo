"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";

export const DirectionAwareHover = ({
  imageUrl,
  imageClassName,
  children,
  childrenClassName,
  className,
}: {
  imageUrl: string;
  imageClassName?: string;
  children?: React.ReactNode | React.ReactNode[];
  childrenClassName?: string;
  className?: string;
}) => {
  const [direction, setDirection] = useState<
    "top" | "bottom" | "left" | "right" | string
  >("top");

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (!e.currentTarget) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const deltaX = x - centerX;
    const deltaY = y - centerY;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      setDirection(deltaX > 0 ? "right" : "left");
    } else {
      setDirection(deltaY > 0 ? "bottom" : "top");
    }
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      className={cn(
        "group relative h-full w-full overflow-hidden rounded-lg bg-stone-100 dark:bg-stone-800",
        className
      )}
    >
      <motion.div
        className="relative h-full w-full"
        initial="initial"
        whileHover={direction}
        variants={{
          initial: {
            scale: 1,
            rotateX: 0,
            rotateY: 0,
          },
          top: {
            scale: 1.1,
            rotateX: 5,
          },
          bottom: {
            scale: 1.1,
            rotateX: -5,
          },
          left: {
            scale: 1.1,
            rotateY: 5,
          },
          right: {
            scale: 1.1,
            rotateY: -5,
          },
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      >
        <img
          alt="image"
          className={cn(
            "h-full w-full object-cover object-center",
            imageClassName
          )}
          src={imageUrl}
        />
        <div
          className={cn(
            "absolute inset-0 z-10 bg-stone-900/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            childrenClassName
          )}
        />
        {children && (
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            {children}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

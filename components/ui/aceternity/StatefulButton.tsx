"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/helpers/cn";
import { CheckIcon, Loader2 } from "lucide-react";

interface StatefulButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick: () => Promise<void> | void;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, StatefulButtonProps>(
  ({ onClick, children, className, disabled, ...props }, ref) => {
    const [state, setState] = useState<"idle" | "loading" | "success">("idle");

    const handleClick = async () => {
      if (state !== "idle") return;

      setState("loading");
      try {
        await onClick();
        setState("success");
        setTimeout(() => setState("idle"), 2000);
      } catch (error) {
        setState("idle");
      }
    };

    return (
      <motion.button
        ref={ref}
        onClick={handleClick}
        disabled={disabled || state !== "idle"}
        className={cn(
          "relative inline-flex h-10 items-center justify-center rounded-md bg-stone-900 px-8 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-stone-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-50/90 dark:focus-visible:ring-stone-300",
          className
        )}
        whileHover={{ scale: state === "idle" ? 1.05 : 1 }}
        whileTap={{ scale: state === "idle" ? 0.95 : 1 }}
        {...props}
      >
        <AnimatePresence mode="wait">
          {state === "loading" && (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
            </motion.span>
          )}
          {state === "success" && (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <CheckIcon className="h-4 w-4" />
            </motion.span>
          )}
          {state === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  }
);

Button.displayName = "StatefulButton";

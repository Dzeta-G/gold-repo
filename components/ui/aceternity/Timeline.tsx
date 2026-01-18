"use client";
import React from "react";
import {
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";
import { useState } from "react";

export const Timeline = ({
  data,
  className,
}: {
  data: {
    title: string;
    content: React.ReactNode;
  }[];
  className?: string;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let point = Math.floor(latest * data.length);
    if (point < 0) point = 0;
    if (point >= data.length) point = data.length - 1;
    setActive(point);
  });

  return (
    <div ref={ref} className={cn("relative", className)}>
      {data.map((item, index) => (
        <div key={index} className="flex justify-center">
          <div className="flex flex-col md:flex-row md:items-center md:justify-center">
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative z-10 rounded-full border-4 border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3"
              >
                <div
                  className={cn(
                    "h-4 w-4 rounded-full bg-stone-900 dark:bg-stone-50",
                    active >= index && "bg-stone-900 dark:bg-stone-50"
                  )}
                />
              </motion.div>
              {index !== data.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={cn(
                    "md:h-24 h-16 w-[4px] bg-stone-200 dark:bg-stone-800",
                    active >= index && "bg-stone-900 dark:bg-stone-50"
                  )}
                />
              )}
            </div>
            <div className="md:w-[60%] md:px-8 px-4 pb-8">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="space-y-2"
              >
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">
                  {item.title}
                </h2>
                <div className="text-stone-600 dark:text-stone-400">
                  {item.content}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

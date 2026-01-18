"use client";
import React, { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/utils/helpers/cn";
import { X } from "lucide-react";

export interface ExpandableCard {
  title: string;
  description: string;
  src: string;
  ctaText: string;
  ctaLink?: string;
  content: React.ReactNode | (() => React.ReactNode);
}

interface ExpandableCardsProps {
  cards: ExpandableCard[];
  className?: string;
}

export const ExpandableCards = ({
  cards,
  className,
}: ExpandableCardsProps) => {
  const [active, setActive] = useState<ExpandableCard | null>(null);
  const id = useId();

  return (
    <>
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 bg-black/20 dark:bg-black/40 h-full w-full z-10"
            />
            <div className="fixed inset-0 grid place-items-center z-[100]">
              <motion.div
                layoutId={`card-${active.title}-${id}`}
                className="w-full max-w-[500px] h-full md:h-fit md:max-h-[90%] flex flex-col bg-white dark:bg-stone-900 sm:rounded-3xl overflow-hidden"
              >
                <motion.div layoutId={`image-${active.title}-${id}`}>
                  <img
                    width={200}
                    height={200}
                    src={active.src}
                    alt={active.title}
                    className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                  />
                </motion.div>

                <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
                  <div className="flex justify-between items-start p-4">
                    <div>
                      <motion.h3
                        layoutId={`title-${active.title}-${id}`}
                        className="font-bold text-stone-900 dark:text-stone-100 text-xl"
                      >
                        {active.title}
                      </motion.h3>
                      <motion.p
                        layoutId={`description-${active.description}-${id}`}
                        className="text-stone-600 dark:text-stone-400"
                      >
                        {active.description}
                      </motion.p>
                    </div>
                    <button
                      onClick={() => setActive(null)}
                      className="ml-4 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="pt-4 px-4 pb-10">
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-stone-700 dark:text-stone-300"
                    >
                      {typeof active.content === "function"
                        ? active.content()
                        : active.content}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
      <ul className={cn("max-w-2xl mx-auto w-full gap-4", className)}>
        {cards.map((card) => (
          <motion.div
            layoutId={`card-${card.title}-${id}`}
            key={`card-${card.title}-${id}`}
            onClick={() => setActive(card)}
            className="p-4 flex flex-col md:flex-row justify-between items-center hover:bg-stone-50 dark:hover:bg-stone-800 rounded-xl cursor-pointer border border-stone-200 dark:border-stone-800"
          >
            <div className="flex gap-4 flex-col md:flex-row flex-1">
              <motion.div layoutId={`image-${card.title}-${id}`}>
                <img
                  width={100}
                  height={100}
                  src={card.src}
                  alt={card.title}
                  className="h-40 w-40 md:h-14 md:w-14 rounded-lg object-cover object-top"
                />
              </motion.div>
              <div>
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="font-medium text-stone-900 dark:text-stone-100 text-center md:text-left"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-stone-600 dark:text-stone-400 text-center md:text-left"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
            <motion.button
              layoutId={`button-${card.title}-${id}`}
              className="px-4 py-2 text-sm rounded-full font-bold bg-stone-100 dark:bg-stone-800 hover:bg-stone-900 dark:hover:bg-stone-700 hover:text-white dark:hover:text-stone-100 text-black dark:text-stone-300 mt-4 md:mt-0 transition-colors"
            >
              {card.ctaText}
            </motion.button>
          </motion.div>
        ))}
      </ul>
    </>
  );
};

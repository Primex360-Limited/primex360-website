"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const words = [
  "Backend & API Architecture",
  "Web & Mobile Development",
  "Product Design",
  "AI & Automation",
  "Cloud & DevOps",
];

export function TextRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-flex flex-col h-auto w-auto min-w-[200px] sm:min-w-[400px] md:min-w-[500px] justify-center overflow-hidden align-middle text-[var(--accent)] vertical-align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center whitespace-normal text-center"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      {/* Invisible placeholder to maintain width/height based on the longest word */}
      <span className="invisible opacity-0 whitespace-normal px-1 text-center">
        Backend & API Architecture
      </span>
    </span>
  );
}

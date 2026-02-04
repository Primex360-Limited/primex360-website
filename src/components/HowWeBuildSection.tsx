"use client";

import { motion } from "framer-motion";
import { Compass, PenTool, Code, Rocket, TrendingUp } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    title: "Discovery",
    description: "Understand business goals, users, constraints, and success metrics through structured research and technical assessment.",
    icon: Compass,
  },
  {
    title: "Design",
    description: "Translate insights into intuitive user experiences, system architecture, and clear product direction.",
    icon: PenTool,
  },
  {
    title: "Build",
    description: "Develop high-quality, scalable software using modern engineering best practices and continuous iteration.",
    icon: Code,
  },
  {
    title: "Launch",
    description: "Deploy with confidence using tested infrastructure, monitoring, and performance optimization.",
    icon: Rocket,
  },
  {
    title: "Scale",
    description: "Continuously improve, optimize, and evolve the product to support growth, new features, and increasing demand.",
    icon: TrendingUp,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export function HowWeBuildSection() {
  return (
    <section className="section-spacing bg-[var(--background)] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl mb-4">
            How We Build
          </h2>
          <p className="text-xl text-[var(--muted-foreground)]">
            A proven, structured approach to designing, building, and scaling high-impact digital products.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid gap-12 md:grid-cols-5"
        >
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-[var(--border)] -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={itemVariants as any}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Icon Circle */}
              <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-[var(--background)] border border-[var(--border)] group-hover:border-[var(--accent)] transition-colors duration-300 mb-6 z-10">
                 <div className="absolute inset-0 rounded-full bg-[var(--muted)]/20 scale-0 group-hover:scale-100 transition-transform duration-300" />
                <step.icon className="w-8 h-8 text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-300" strokeWidth={1.5} />
              </div>

              {/* Connecting Line (Mobile) - Vertical */}
               {index !== steps.length - 1 && (
                <div className="md:hidden absolute top-24 bottom-0 left-1/2 w-px bg-[var(--border)] -translate-x-1/2 -z-10 h-full" />
              )}

              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

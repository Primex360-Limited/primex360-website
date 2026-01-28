"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Cpu, Globe, Layers, Server, Box } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Backend & API Architecture",
    description: "Scalable, high-concurrency systems powering your business logic.",
    icon: Server,
  },
  {
    title: "Web & Mobile Development",
    description: "High-performance applications for every device and platform.",
    icon: Globe,
  },
  {
    title: "Product Design",
    description: "User-centric interfaces that drive engagement and retention.",
    icon: Layers,
  },
  {
    title: "AI & Automation",
    description: "Intelligent systems to optimize workflows and decision making.",
    icon: Cpu,
  },
  {
    title: "Cloud & DevOps",
    description: "Secure, automated infrastructure for speed and reliability.",
    icon: Code,
  },
  {
    title: "Custom Software Products",
    description: "Building marketplace products like Authemtify (OTP SaaS) and other upcoming innovations.",
    icon: Box,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function ExpertiseSection() {
  return (
    <section className="py-32 border-t border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Our Expertise
          </h2>
          <p className="mt-4 text-xl text-[var(--muted-foreground)]">
            We deliver end-to-end software engineering services with a focus on quality, scalability, and business impact.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants as any}
              className="group relative p-8 rounded-2xl border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] transition-colors duration-300"
            >
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--muted)] text-[var(--foreground)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors duration-300">
                <service.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3">
                {service.title}
              </h3>
              <p className="text-[var(--muted-foreground)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-20 text-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { faqData } from "@/lib/faq";
import { Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FaqSection() {
  // Only show first 4 items
  const previewFaq = faqData.slice(0, 4);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing bg-[var(--background)]">
      <div className="max-w-4xl mx-auto container-padding">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              Common questions about our services and how we work.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {previewFaq.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div 
                className={`rounded-2xl border transition-all duration-200 ${
                  openIndex === index 
                    ? "bg-[var(--card)] border-[var(--accent)] shadow-lg" 
                    : "bg-[var(--card)]/50 border-[var(--border)] hover:border-[var(--accent)]/50"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full p-5 text-left focus:outline-none"
                  aria-expanded={openIndex === index}
                >
                  <span className={`text-base sm:text-lg font-semibold transition-colors ${
                    openIndex === index ? "text-[var(--foreground)]" : "text-[var(--foreground)]/80"
                  }`}>
                    {faq.question}
                  </span>
                  <span className={`ml-4 flex-shrink-0 p-1 rounded-full border transition-colors ${
                    openIndex === index 
                      ? "bg-[var(--accent)] border-[var(--accent)] text-white" 
                      : "border-[var(--border)] text-[var(--muted-foreground)]"
                  }`}>
                    {openIndex === index ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-[var(--muted-foreground)] leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[var(--foreground)] transition-all border rounded-full border-[var(--border)] hover:bg-[var(--muted)] group"
            >
              View All Questions
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

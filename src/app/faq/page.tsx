"use client";

import { useState } from "react";
import { faqData } from "@/lib/faq";
import { Plus, Minus, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function FAQPage() {
  // State to track which item is open. 
  // null means all closed. number means that index is open.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] pt-24 pb-20">
      <div className="container-padding max-w-4xl mx-auto w-full">
        
        {/* Page Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--muted)]/50 border border-[var(--border)] text-sm text-[var(--muted-foreground)]">
            <HelpCircle className="w-4 h-4 text-[var(--accent)]" />
            <span>Support Center</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Everything you need to know about Primex 360 and how we work.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div 
              key={index} 
              className={`rounded-2xl border transition-all duration-200 ${
                openIndex === index 
                  ? "bg-[var(--card)] border-[var(--accent)] shadow-lg" 
                  : "bg-[var(--card)]/50 border-[var(--border)] hover:border-[var(--accent)]/50"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex items-center justify-between w-full p-6 text-left focus:outline-none"
                aria-expanded={openIndex === index}
              >
                <span className={`text-lg font-semibold transition-colors ${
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
                  <div className="px-6 pb-6 text-[var(--muted-foreground)] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-3xl bg-[var(--muted)]/30 border border-[var(--border)] text-center">
          <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">Still have questions?</h3>
          <p className="text-[var(--muted-foreground)] mb-8 max-w-xl mx-auto">
            Can’t find the answer you’re looking for? Please chat to our friendly team.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-[var(--accent)]/20 hover:shadow-xl hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

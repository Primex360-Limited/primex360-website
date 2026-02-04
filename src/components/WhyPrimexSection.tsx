"use client";

import Image from "next/image";
import { Briefcase, TrendingUp, Layers, CheckCircle2, Users } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function WhyPrimexSection() {
  const reasons = [
    {
      title: "Business-first engineering",
      description: "We solve real problems, not just technical tasks.",
      icon: Briefcase,
    },
    {
      title: "Scalable solutions",
      description: "Built to grow with your organization.",
      icon: TrendingUp,
    },
    {
      title: "Industry flexibility",
      description: "Adaptable across sectors and use cases.",
      icon: Layers,
    },
    {
      title: "Reliable execution",
      description: "Clear workflows, accountability, delivery.",
      icon: CheckCircle2,
    },
    {
      title: "Long-term partnership",
      description: "We build with you, not just for you.",
      icon: Users,
    },
  ];

  return (
    <section className="section-spacing bg-[var(--background)] overflow-hidden">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Content */}
          <div>
            <ScrollReveal>
              <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-6">
                  <span>WHY PRIMEX 360</span>
                </div>
                <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-6">
                  Why Businesses Choose Primex 360
                </h2>
                <p className="text-lg text-[var(--muted-foreground)]">
                  We don't just write code; we build resilient, scalable digital products that drive real business growth.
                </p>
              </div>
            </ScrollReveal>

            <div className="space-y-6">
              {reasons.map((reason, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--muted)] flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors duration-300">
                      <reason.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">
                        {reason.title}
                      </h3>
                      <p className="text-[var(--muted-foreground)] text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.2}>
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-[var(--border)] group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
              <Image
                src="/hero-bg-laptop.jpg"
                alt="Primex 360 Team at work"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 z-20 bg-[var(--background)]/90 backdrop-blur-md border border-[var(--border)] p-6 rounded-xl shadow-lg max-w-xs">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-[var(--background)] bg-[var(--muted)] overflow-hidden relative">
                         <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">
                    Trusted by industry leaders
                  </div>
                </div>
                <div className="h-1.5 w-full bg-[var(--muted)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--accent)] w-[85%] rounded-full" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

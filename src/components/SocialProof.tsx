"use client";

import { TrendingUp, Users, Award, Clock } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function SocialProof() {
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      value: "50+",
      label: "Global Clients",
      description: "Trusted by leading enterprises",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      value: "150+",
      label: "Projects Delivered",
      description: "Successfully launched",
    },
    {
      icon: <Award className="w-6 h-6" />,
      value: "99%",
      label: "Client Satisfaction",
      description: "Consistently high ratings",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      value: "24/7",
      label: "Support Available",
      description: "Always here to help",
    },
  ];

  return (
    <section className="section-spacing bg-[var(--muted)]/30 border-y border-[var(--border)]">
      <div className="max-w-7xl mx-auto container-padding">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Our track record speaks for itself. We deliver results that matter.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="text-center p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors group">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] mb-4 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-[var(--foreground)] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-[var(--foreground)] mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {stat.description}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

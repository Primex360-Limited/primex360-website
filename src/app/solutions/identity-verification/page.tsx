import Link from "next/link";
import { CheckCircle2, ShieldCheck, UserCheck, Lock, Fingerprint, FileCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function IdentityVerificationPage() {
  const features = [
    {
      title: "Biometric Verification",
      description: "Advanced facial recognition and liveness detection to prevent spoofing attacks.",
      icon: Fingerprint
    },
    {
      title: "Document Verification",
      description: "Automated extraction and verification of global ID documents (Passports, Driver's Licenses).",
      icon: FileCheck
    },
    {
      title: "AML & PEPS Screening",
      description: "Real-time screening against global watchlists for Anti-Money Laundering compliance.",
      icon: ShieldCheck
    },
    {
      title: "KYC/KYB Workflows",
      description: "Customizable workflows for Know Your Customer and Know Your Business verification.",
      icon: UserCheck
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-6">
              <Lock className="w-4 h-4" />
              <span>Security First</span>
            </div>
            <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl mb-6">
              Identity Verification & Access Systems.
            </h1>
            <p className="text-xl text-[var(--muted-foreground)] leading-relaxed">
              Build trust and safety with enterprise-grade identity management. We provide secure onboarding, authentication, and compliance workflows that protect your business and your users.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">Why Identity Matters</h2>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed mb-6">
                  In today's digital landscape, trust is currency. Identity fraud and regulatory non-compliance cost businesses millions annually. 
                  Our solutions help you stay ahead of threats while ensuring a seamless user experience.
                </p>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                  From frictionless user onboarding to robust multi-factor authentication, we engineer systems that balance security with usability.
                </p>
              </div>
              <div className="bg-[var(--card)] p-8 rounded-3xl border border-[var(--border)] shadow-sm">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  {[
                    "Fraud Prevention & Risk Mitigation",
                    "Global Regulatory Compliance (GDPR, HIPAA, etc.)",
                    "Frictionless User Onboarding",
                    "Secure Access Control",
                    "Real-time Identity Verification"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span className="text-[var(--foreground)] font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)]">Core Capabilities</h2>
            <p className="mt-4 text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Our identity solutions are built on modern standards and cutting-edge technology.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:shadow-lg group">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center mb-6 group-hover:bg-[var(--accent)]/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-[var(--accent)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3">{feature.title}</h3>
                  <p className="text-[var(--muted-foreground)]">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--background)] border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">
            Secure your platform today.
          </h2>
          <p className="text-lg text-[var(--muted-foreground)] mb-10">
            Let's build a secure and compliant identity system for your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-[var(--accent)]/20 hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Code, Layers, Globe } from "lucide-react";
import { TextRotator } from "@/components/TextRotator";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ClientsSection } from "@/components/ClientsSection";
import { HowWeBuildSection } from "@/components/HowWeBuildSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialProof } from "@/components/SocialProof";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)]">
      
      {/* 1. Hero Section */}
      <section className="relative flex flex-col justify-center min-h-[85vh] px-4 pt-24 pb-20 overflow-hidden sm:px-6 lg:px-8">
        {/* Background Noise/Gradient */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] blur-[100px]" />
        
        {/* Hero Image/Visual Element */}
        <div className="absolute inset-0 z-0 opacity-5 dark:opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)] rounded-full blur-[120px]" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-500 rounded-full blur-[100px] opacity-50" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--muted)]/50 border border-[var(--border)] mb-8 text-xs sm:text-sm text-[var(--muted-foreground)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]"></span>
            </span>
            Trusted by 50+ Global Enterprises
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
            We Build <br />
            <TextRotator /> <br />
            For Global Enterprises.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-base text-[var(--muted-foreground)] sm:text-xl">
            Primex360 is a premier software consultancy. We design and engineer premium digital solutions that drive authority, trust, and scale.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 mt-10 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Start a Project
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[var(--foreground)] transition-all border rounded-full border-[var(--border)] hover:bg-[var(--muted)] hover:border-[var(--accent)]"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Clients Section */}
      <ClientsSection />

      {/* 3. What We Do (Solutions Overview) */}
      <section className="py-24 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">Engineered for Excellence.</h2>
              <p className="mt-4 text-lg text-[var(--muted-foreground)]">Strategic solutions for complex digital challenges.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Digital Transformation", icon: <Globe className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Modernize legacy systems into agile, scalable digital ecosystems." },
              { title: "Custom Software", icon: <Code className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Bespoke applications built with precision for your specific business needs." },
              { title: "Enterprise Platforms", icon: <Layers className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Robust, secure, and high-performance platforms for global operations." },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group p-8 border border-[var(--border)] rounded-2xl bg-[var(--muted)]/50 hover:bg-[var(--muted)] transition-all hover:-translate-y-1">
                  {card.icon}
                  <h3 className="text-xl font-semibold text-[var(--foreground)]">{card.title}</h3>
                  <p className="mt-3 text-[var(--muted-foreground)]">{card.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Breakdown (Replaced with ExpertiseSection) */}
      <ExpertiseSection />

      {/* 5. Case Studies Preview */}
      <section className="py-24 bg-[var(--muted)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex justify-between items-end mb-12">
              <div>
                 <h2 className="text-3xl font-bold text-[var(--foreground)]">Proven Impact</h2>
                 <p className="mt-2 text-[var(--muted-foreground)]">Real results for industry leaders.</p>
              </div>
              <Link href="/case-studies" className="hidden md:flex items-center text-[var(--accent)] hover:text-[var(--foreground)] transition-colors">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-2">
            {[
               { title: "Fintech Evolution", industry: "Finance", result: "+200% Transaction Speed" },
               { title: "Global Logistics Core", industry: "Supply Chain", result: "Real-time Tracking at Scale" },
            ].map((study, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="p-8 rounded-3xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors group">
                  <div className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase mb-2">{study.industry}</div>
                  <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{study.title}</h3>
                  <p className="text-[var(--muted-foreground)] mb-6">{study.result}</p>
                  <Link href="/case-studies" className="text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors inline-flex items-center">
                    Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-8 md:hidden">
             <Link href="/case-studies" className="flex items-center text-[var(--accent)]">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Process Section */}
      <HowWeBuildSection />

      {/* 7. Social Proof Stats */}
      <SocialProof />

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 9. Newsletter Signup */}
      <NewsletterSignup />

      {/* 10. CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--accent)]/10" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Ready to build the future?</h2>
          <p className="mt-6 text-xl text-[var(--muted-foreground)]">Let&apos;s turn your vision into a world-class digital product.</p>
          <div className="mt-10">
             <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-red-900/20 hover:shadow-xl hover:-translate-y-0.5"
            >
              Let&apos;s Build Your Product
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

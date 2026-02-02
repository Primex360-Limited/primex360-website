import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, Layers, Globe, Lock, MessageSquare } from "lucide-react";
import { TextRotator } from "@/components/TextRotator";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ClientsSection } from "@/components/ClientsSection";
import { HowWeBuildSection } from "@/components/HowWeBuildSection";
import { WhyPrimexSection } from "@/components/WhyPrimexSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialProof } from "@/components/SocialProof";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)]">
      
      {/* 1. Hero Section */}
      <section className="relative flex flex-col justify-center min-h-[90vh] px-4 pt-24 pb-12 overflow-hidden sm:px-6 lg:px-8">
        {/* Premium Abstract Tech Background - Best Option */}
        <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Light Mode Background: Grey/Silver Tech (More Contrast) */}
            <Image
              src="/hero-bg-mountains.jpg"
              alt="Geometric Mountain Tech Background"
              fill
              className="object-cover dark:hidden"
              priority
            />
            
            {/* Dark Mode Background: Dark Futuristic Network */}
            <Image
              src="/hero-bg-dark.jpg"
              alt="Futuristic Network Background"
              fill
              className="object-cover hidden dark:block"
              priority
            />

            {/* Light Mode Overlay: Minimal White to let Grey Pop */}
            <div className="absolute inset-0 bg-white/30 dark:hidden" />
            
            {/* Dark Mode Overlay: Standard Dark */}
            <div className="absolute inset-0 hidden dark:block dark:bg-black/40" />
            
            {/* Bottom Gradient for both */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
          </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--muted)]/50 border border-[var(--border)] mb-8 text-xs sm:text-sm text-[var(--muted-foreground)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]"></span>
            </span>
            Trusted by 50+ Global Enterprises
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl leading-tight drop-shadow-sm">
            We Build <br />
            <TextRotator /> <br />
            For Global Enterprises.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-base font-medium text-[var(--foreground)] sm:text-lg lg:text-xl leading-relaxed drop-shadow-md">
            Primex 360 is a technology solutions company that partners with businesses across industries to design, develop, and deliver scalable digital platforms, infrastructure, and product systems.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 mt-12 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-[var(--accent)]/20 hover:shadow-xl hover:shadow-[var(--accent)]/30 hover:-translate-y-0.5 hover:scale-105"
            >
              Talk to Our Team
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[var(--foreground)] transition-all border-2 rounded-full border-[var(--border)] bg-[var(--background)]/50 backdrop-blur-sm hover:bg-[var(--muted)]/50 hover:border-[var(--accent)] hover:shadow-lg"
            >
              Explore What We Do
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Clients Section */}
      <ClientsSection />

      {/* 3. What We Do (Solutions Overview) */}
      <section className="py-24 bg-[var(--background)] relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
            <Image
              src="/hero-bg-chip.jpg"
              alt="Microchip Background"
              fill
              className="object-cover"
            />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">Engineered for Excellence.</h2>
              <p className="mt-4 text-lg text-[var(--muted-foreground)]">Strategic solutions for complex digital challenges.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { 
                title: "Identity Verification", 
                href: "/solutions/identity-verification",
                icon: <Lock className="w-8 h-8 mb-4 text-[var(--accent)]" />, 
                desc: "Secure onboarding, authentication, and compliance workflows." 
              },
              { 
                title: "Communication & Messaging", 
                href: "/solutions/communication-messaging",
                icon: <MessageSquare className="w-8 h-8 mb-4 text-[var(--accent)]" />, 
                desc: "Reliable communication across SMS, Email, WhatsApp, and notification channels." 
              },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link href={card.href} className="block group h-full">
                  <div className="h-full p-8 border border-[var(--border)] rounded-2xl bg-[var(--muted)]/50 hover:bg-[var(--muted)] transition-all hover:-translate-y-1 hover:shadow-lg">
                    {card.icon}
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">{card.title}</h3>
                    <p className="mt-3 text-[var(--muted-foreground)]">{card.desc}</p>
                  </div>
                </Link>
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
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Header & Image */}
            <div className="space-y-8 order-last lg:order-first">
               <ScrollReveal>
                <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border border-[var(--border)] group">
                  <Image
                    src="/hero-bg-earth.jpg"
                    alt="Global Impact"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  
                  {/* Floating Stat */}
                  <div className="absolute bottom-6 left-6 right-6 bg-[var(--background)]/90 backdrop-blur-md p-6 rounded-xl border border-[var(--border)] shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                        <Globe className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[var(--foreground)]">50+</div>
                        <div className="text-sm text-[var(--muted-foreground)]">Global Enterprise Partners</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Content & Cards */}
            <div className="space-y-8">
              <ScrollReveal delay={0.2}>
                <div>
                   <h2 className="text-3xl font-bold text-[var(--foreground)]">Proven Impact</h2>
                   <p className="mt-4 text-lg text-[var(--muted-foreground)]">Real results for industry leaders. We deliver measurable value through technical excellence.</p>
                </div>
              </ScrollReveal>

              <div className="grid gap-6">
                {[
                   { title: "Fintech Evolution", industry: "Finance", result: "+200% Transaction Speed" },
                   { title: "Global Logistics Core", industry: "Supply Chain", result: "Real-time Tracking at Scale" },
                ].map((study, i) => (
                  <ScrollReveal key={i} delay={0.3 + (i * 0.1)}>
                    <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase">{study.industry}</div>
                        <ArrowRight className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{study.title}</h3>
                      <p className="text-[var(--muted-foreground)]">{study.result}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.5}>
                <Link href="/case-studies" className="inline-flex items-center text-[var(--accent)] hover:text-[var(--foreground)] transition-colors font-medium">
                  View All Case Studies <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Process Section */}
      <HowWeBuildSection />

      {/* 7. Why Primex 360 */}
      <WhyPrimexSection />

      {/* 8. Social Proof Stats */}
      <SocialProof />

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. Newsletter Signup */}
      <NewsletterSignup />

      {/* 11. CTA Section */}
      <section className="py-32 relative overflow-hidden">
        

        <div className="absolute inset-0 bg-[var(--accent)]/5 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Let’s Build Something Reliable</h2>
          <p className="mt-6 text-xl text-[var(--muted-foreground)]">Whether you’re launching a new platform, upgrading existing systems, or solving complex technology challenges, Primex 360 is ready to help.</p>
          <div className="mt-10">
             <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-red-900/20 hover:shadow-xl hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

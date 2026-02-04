import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, Layout, Lock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function CaseStudies() {
  const cases = [
    {
      title: "Identity & Verification Infrastructure for a High-Trust Platform",
      industry: "Regulated Digital Platform",
      challenge: "The client needed a secure and compliant way to verify users during onboarding while preventing fraud, duplicate accounts, and identity risks. They also required a system that could integrate seamlessly into their existing platform without disrupting user experience.",
      deliverables: [
        "Modular KYC verification workflows",
        "Multi-ID support (BVN, NIN, Passport, etc.)",
        "OTP authentication and secure access flows",
        "Admin dashboard for compliance monitoring",
        "Audit logging and verification tracking"
      ],
      outcome: [
        "Faster onboarding with reduced manual review",
        "Improved trust and compliance readiness",
        "Scalable verification infrastructure for future growth"
      ],
      image: "/hero-bg-matrix.jpg", 
      icon: ShieldCheck,
      theme: {
        main: "text-emerald-600",
        bg: "bg-emerald-600/10",
        border: "group-hover:border-emerald-500",
        bullet: "text-emerald-600",
        badge: "bg-emerald-600"
      }
    },
    {
      title: "White-Label Platform Architecture for B2B Expansion",
      industry: "Platform & Infrastructure",
      challenge: "A business wanted to expand into a B2B model by offering their platform as a white-label product for external clients. They needed multi-tenant architecture and customization capabilities.",
      deliverables: [
        "White-label capable platform foundation",
        "Tenant-based isolation and configuration",
        "Client branding controls",
        "API key management and usage tracking",
        "Admin and operational tooling"
      ],
      outcome: [
        "Platform became commercially reusable",
        "Faster onboarding of external business clients",
        "New revenue model enabled through infrastructure"
      ],
      image: "/hero-bg-code.jpg",
      icon: Layout,
      theme: {
        main: "text-violet-600",
        bg: "bg-violet-600/10",
        border: "group-hover:border-violet-500",
        bullet: "text-violet-600",
        badge: "bg-violet-600"
      }
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
       {/* Page Header */}
       <section className="relative section-spacing container-padding overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
            <Image
              src="/hero-bg-poly.jpg"
              alt="Background"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
         </div>

         <div className="max-w-4xl mx-auto text-center relative z-10">
           <ScrollReveal>
             <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl md:text-6xl mb-6">
               Case Studies
             </h1>
             <p className="text-xl md:text-2xl text-[var(--foreground)] font-medium mb-4">
               Real technology solutions we’ve delivered for businesses building scalable digital platforms across industries.
             </p>
             <p className="text-lg text-[var(--muted-foreground)] max-w-3xl mx-auto">
               At Primex 360, we don’t just talk about technology, we build systems that work in the real world. Here are examples of projects where we helped organizations launch, improve, and scale critical digital products.
             </p>
           </ScrollReveal>
         </div>
       </section>

       {/* Intro Section */}
       <section className="section-spacing bg-[var(--muted)]/30">
         <div className="max-w-7xl mx-auto container-padding text-center">
           <ScrollReveal>
             <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-6">Proven Delivery Across Industries</h2>
             <p className="text-lg text-[var(--muted-foreground)] max-w-3xl mx-auto">
               Every business has unique challenges, whether it’s scaling infrastructure, securing onboarding, improving user experience, or building an end-to-end platform. Our case studies highlight how we approach problems, design solutions, and deliver measurable outcomes.
             </p>
           </ScrollReveal>
         </div>
       </section>

       {/* Case Studies List */}
       <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <div className="space-y-16 lg:space-y-24">
            {cases.map((study, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className={`group grid lg:grid-cols-2 gap-12 items-start border border-[var(--border)] rounded-3xl p-8 bg-[var(--card)] transition-all shadow-sm hover:shadow-md ${study.theme.border}`}>
                  
                  {/* Content Column */}
                  <div className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg ${study.theme.bg}`}>
                            <study.icon className={`w-6 h-6 ${study.theme.main}`} />
                        </div>
                        <div className={`text-sm font-bold tracking-wider uppercase ${study.theme.main}`}>{study.industry}</div>
                    </div>
                    
                    <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6 leading-tight">{study.title}</h2>
                    
                    <div className="space-y-8 flex-grow">
                        <div>
                          <h3 className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-2 flex items-center gap-2">
                            <Lock className="w-4 h-4" /> The Challenge
                          </h3>
                          <p className="text-[var(--foreground)]/80 leading-relaxed">{study.challenge}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Layers className="w-4 h-4" /> What Primex 360 Delivered
                          </h3>
                          <ul className="grid gap-2">
                            {study.deliverables.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-[var(--foreground)]/80">
                                    <CheckCircle2 className={`w-4 h-4 mt-1 flex-shrink-0 ${study.theme.main}`} />
                                    <span>{item}</span>
                                </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-3 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" /> Outcome
                          </h3>
                          <ul className="grid gap-2">
                            {study.outcome.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-[var(--foreground)]/80">
                                    <div className={`w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0 ${study.theme.badge}`} />
                                    <span>{item}</span>
                                </li>
                            ))}
                          </ul>
                        </div>
                    </div>
                  </div>
                  
                  {/* Image/Visual Column */}
                  <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-[var(--muted)] border border-[var(--border)]">
                    <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                        <div className={`inline-flex items-center text-white font-medium backdrop-blur-sm px-4 py-2 rounded-full text-sm ${study.theme.badge} opacity-90`}>
                            Primex 360 Case Study
                        </div>
                    </div>
                  </div>

                </div>
              </ScrollReveal>
            ))}
         </div>
       </section>

       {/* Closing CTA */}
       <section className="py-24 bg-[var(--muted)]/30 relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] blur-3xl" />
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <ScrollReveal>
                    <h2 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl mb-6">Ready to Build Something That Works?</h2>
                    <p className="text-xl text-[var(--muted-foreground)] mb-10">
                        Whether you are launching a new platform, upgrading your infrastructure, or solving complex technology challenges, Primex 360 is ready to help.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Talk to Our Team <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link
                            href="/services"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-[var(--foreground)] transition-all border-2 rounded-full border-[var(--border)] bg-[var(--background)] hover:bg-[var(--muted)] hover:border-[var(--accent)]"
                        >
                            Explore What We Do
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
       </section>
    </div>
  );
}
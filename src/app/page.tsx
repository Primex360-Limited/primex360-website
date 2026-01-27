import Link from "next/link";
import { ArrowRight, Code, Layers, Globe } from "lucide-react";
import { TextRotator } from "@/components/TextRotator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)]">
      
      {/* 1. Hero Section */}
      <section className="relative flex flex-col justify-center min-h-screen px-4 py-24 overflow-hidden sm:px-6 lg:px-8">
        {/* Background Noise/Gradient */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] blur-[100px]" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
            We Build <br />
            <TextRotator /> <br />
            For Global Enterprises.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-[var(--muted-foreground)] sm:text-xl">
            Primex360 is a premier software consultancy. We design and engineer premium digital solutions that drive authority, trust, and scale.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 mt-10 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)]"
            >
              Start a Project
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[var(--foreground)] transition-all border rounded-full border-[var(--border)] hover:bg-[var(--muted)]"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Trust & Credibility Strip */}
      <section className="py-12 border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 items-center justify-items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Placeholders for logos - using text for now as requested "Logos or placeholders" */}
             <div className="text-xl font-bold text-[var(--muted-foreground)]">GLOBAL CORP</div>
             <div className="text-xl font-bold text-[var(--muted-foreground)]">NEXUS TECH</div>
             <div className="text-xl font-bold text-[var(--muted-foreground)]">VENTURE CAP</div>
             <div className="text-xl font-bold text-[var(--muted-foreground)]">ENTERPRISE X</div>
          </div>
        </div>
      </section>

      {/* 3. What We Do (Solutions Overview) */}
      <section className="py-24 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">Engineered for Excellence.</h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">Strategic solutions for complex digital challenges.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Digital Transformation", icon: <Globe className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Modernize legacy systems into agile, scalable digital ecosystems." },
              { title: "Custom Software", icon: <Code className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Bespoke applications built with precision for your specific business needs." },
              { title: "Enterprise Platforms", icon: <Layers className="w-8 h-8 mb-4 text-[var(--accent)]" />, desc: "Robust, secure, and high-performance platforms for global operations." },
            ].map((card, i) => (
              <div key={i} className="group p-8 border border-[var(--border)] rounded-2xl bg-[var(--muted)]/50 hover:bg-[var(--muted)] transition-all hover:-translate-y-1">
                {card.icon}
                <h3 className="text-xl font-semibold text-[var(--foreground)]">{card.title}</h3>
                <p className="mt-3 text-[var(--muted-foreground)]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Breakdown */}
      <section className="py-24 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-16">Our Expertise</h2>
           <div className="space-y-8">
             {[
               { name: "Product Design", desc: "User-centric interfaces that drive engagement and retention." },
               { name: "Web & Mobile Development", desc: "High-performance applications for every device and platform." },
               { name: "Backend & APIs", desc: "Scalable architecture powering your business logic." },
               { name: "Cloud & DevOps", desc: "Secure, automated infrastructure for speed and reliability." },
               { name: "AI & Automation", desc: "Intelligent systems to optimize workflows and decision making." },
             ].map((service, i) => (
               <div key={i} className="flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-[var(--border)] group hover:border-[var(--accent)] transition-colors">
                 <h3 className="text-2xl font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">{service.name}</h3>
                 <p className="mt-2 md:mt-0 text-[var(--muted-foreground)] md:max-w-md md:text-right">{service.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 5. Case Studies Preview */}
      <section className="py-24 bg-[var(--muted)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
               <h2 className="text-3xl font-bold text-[var(--foreground)]">Proven Impact</h2>
               <p className="mt-2 text-[var(--muted-foreground)]">Real results for industry leaders.</p>
            </div>
            <Link href="/case-studies" className="hidden md:flex items-center text-[var(--accent)] hover:text-[var(--foreground)] transition-colors">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
               { title: "Fintech Evolution", industry: "Finance", result: "+200% Transaction Speed" },
               { title: "Global Logistics Core", industry: "Supply Chain", result: "Real-time Tracking at Scale" },
            ].map((study, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors group">
                <div className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase mb-2">{study.industry}</div>
                <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{study.title}</h3>
                <p className="text-[var(--muted-foreground)] mb-6">{study.result}</p>
                <Link href="/case-studies" className="text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors inline-flex items-center">
                  Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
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
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-[var(--foreground)] text-center mb-16">How We Build</h2>
           <div className="grid gap-4 md:grid-cols-5 text-center">
             {["Discovery", "Design", "Build", "Launch", "Scale"].map((step, i) => (
               <div key={i} className="relative">
                 <div className="w-12 h-12 mx-auto rounded-full bg-[var(--muted)] flex items-center justify-center text-[var(--foreground)] font-bold mb-4 border border-[var(--border)]">
                   {i + 1}
                 </div>
                 <h3 className="text-lg font-semibold text-[var(--foreground)]">{step}</h3>
                 {i < 4 && <div className="hidden md:block absolute top-6 left-1/2 w-full h-px bg-[var(--border)] -z-10" />}
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--accent)]/10" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Ready to build the future?</h2>
          <p className="mt-6 text-xl text-[var(--muted-foreground)]">Let&apos;s turn your vision into a world-class digital product.</p>
          <div className="mt-10">
             <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-red-900/20"
            >
              Let&apos;s Build Your Product
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

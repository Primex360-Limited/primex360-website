import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

interface Solution {
  id: string;
  title: string;
  desc: string;
  problem: string;
  approach: string;
  value: string;
  href?: string;
}

export default function Solutions() {
  const solutions: Solution[] = [
    {
      id: "identity",
      title: "Identity & Verification",
      desc: "Secure onboarding, authentication, and compliance workflows.",
      problem: "Identity fraud and regulatory non-compliance cost businesses millions annually.",
      approach: "Robust identity management with MFA, biometric verification, and KYC/KYB integration.",
      value: "Fraud prevention, GDPR/HIPAA compliance, and frictionless user onboarding.",
      href: "/solutions/identity-verification"
    },
    {
      id: "communication",
      title: "Communication Systems",
      desc: "Reliable communication across SMS, Email, WhatsApp, and notification channels.",
      problem: "Fragmented communication channels lead to poor user engagement and missed critical alerts.",
      approach: "Unified messaging API integrating SMS, Email, WhatsApp, and push notifications.",
      value: "Higher engagement rates and instant, reliable delivery of critical information.",
      href: "/solutions/communication-messaging"
    },
    {
      id: "fintech",
      title: "Fintech",
      desc: "Secure, high-frequency trading platforms and banking infrastructure.",
      problem: "Legacy banking systems are slow, insecure, and unable to handle modern transaction volumes.",
      approach: "We build microservices-based architectures with real-time data processing and bank-grade security.",
      value: "99.99% uptime, sub-millisecond latency, and full regulatory compliance."
    },
    {
      id: "saas",
      title: "SaaS Platforms",
      desc: "Scalable multi-tenant applications designed for rapid growth.",
      problem: "Scaling a product from MVP to enterprise-grade often requires a complete rewrite.",
      approach: "Modular, cloud-native architecture that scales horizontally from day one.",
      value: "Seamless scaling to millions of users with zero downtime."
    },
    {
      id: "enterprise",
      title: "Enterprise Systems",
      desc: "Complex internal tools that streamline global operations.",
      problem: "Disconnected data silos and manual workflows slow down decision making.",
      approach: "Unified data lakes and intelligent automation layers integrating all business functions.",
      value: "30% reduction in operational costs and real-time business intelligence."
    },
    {
      id: "startups",
      title: "High-Growth Startups",
      desc: "MVP to IPO technical partnership.",
      problem: "Need to move fast without accumulating crippling technical debt.",
      approach: "Rapid iteration using battle-tested boilerplate and scalable foundations.",
      value: "Launch in weeks, not months, with a solid foundation for future growth."
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
       <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <ScrollReveal>
           <div className="max-w-3xl">
             <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Strategic Solutions.</h1>
             <p className="mt-6 text-xl text-[var(--muted-foreground)]">
               We don&apos;t just write code; we solve complex business problems through technology.
             </p>
           </div>
         </ScrollReveal>
       </section>

       <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
         <div className="space-y-24">
           {solutions.map((sol, i) => (
             <ScrollReveal key={sol.id} delay={i * 0.15}>
               <div className="grid md:grid-cols-2 gap-12 items-start border-t border-[var(--border)] pt-12 group">
                 <div>
                   <h2 className="text-3xl font-bold text-[var(--foreground)] mb-4">{sol.title}</h2>
                   <p className="text-xl text-[var(--muted-foreground)] mb-8">{sol.desc}</p>
                   <Link href={sol.href || "/contact"} className="inline-flex items-center text-[var(--accent)] hover:text-[var(--foreground)] transition-colors font-medium group-hover:gap-2">
                    {sol.href ? "Learn More" : "Discuss Your Project"} <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                 </div>
                 <div className="space-y-8">
                   <div className="bg-[var(--muted)] p-6 rounded-2xl border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                     <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">The Challenge</h3>
                     <p className="text-[var(--foreground)]">{sol.problem}</p>
                   </div>
                   <div className="bg-[var(--muted)] p-6 rounded-2xl border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                     <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">Our Approach</h3>
                     <p className="text-[var(--foreground)]">{sol.approach}</p>
                   </div>
                   <div className="flex items-start gap-3 p-4 bg-[var(--accent)]/5 rounded-xl border border-[var(--accent)]/20">
                     <CheckCircle2 className="w-6 h-6 text-[var(--accent)] shrink-0" />
                     <div>
                       <h3 className="text-[var(--foreground)] font-semibold">Value Delivered</h3>
                       <p className="text-[var(--muted-foreground)] text-sm mt-1">{sol.value}</p>
                     </div>
                   </div>
                 </div>
               </div>
             </ScrollReveal>
           ))}
         </div>
       </section>
    </div>
  );
}

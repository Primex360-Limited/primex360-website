import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, TrendingUp, Users } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function CaseStudies() {
  const cases = [
    {
      title: "Fintech Core Migration",
      industry: "Financial Services",
      challenge: "Legacy infrastructure was causing 40% downtime during peak hours and preventing new feature rollout.",
      solution: "Migrated to a microservices architecture on AWS with Kubernetes orchestration and automated CI/CD.",
      result: "99.99% uptime, 3x faster deployment cycles, and 20% operational cost reduction.",
      metric: "99.99% Uptime",
      icon: <TrendingUp className="w-6 h-6 text-[var(--accent)]" />
    },
    {
      title: "Global Logistics Platform",
      industry: "Supply Chain",
      challenge: "Lack of real-time visibility into shipments caused delays and customer dissatisfaction.",
      solution: "Developed a custom IoT-enabled tracking platform with a React Native mobile app for drivers.",
      result: "Real-time tracking for 50k+ shipments daily and a 25% increase in on-time deliveries.",
      metric: "50k+ Daily Shipments",
      icon: <BarChart3 className="w-6 h-6 text-[var(--accent)]" />
    },
    {
      title: "Healthcare Patient Portal",
      industry: "Healthcare",
      challenge: "Patient data was siloed, leading to poor user experience and administrative inefficiencies.",
      solution: "Built a secure, HIPAA-compliant patient portal integrating with multiple EMR systems.",
      result: "Reduced administrative overhead by 40% and improved patient satisfaction scores by 50%.",
      metric: "40% Admin Savings",
      icon: <Users className="w-6 h-6 text-[var(--accent)]" />
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
       <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <div className="max-w-3xl">
           <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Proven Impact.</h1>
           <p className="mt-6 text-xl text-[var(--muted-foreground)]">
             Real-world results for ambitious enterprises. We let our work speak for itself.
           </p>
         </div>
       </section>

       <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
         <div className="space-y-12">
            {cases.map((study, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group grid md:grid-cols-2 gap-8 p-8 rounded-3xl bg-[var(--muted)]/30 border border-[var(--border)] hover:border-[var(--accent)] transition-all">
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase mb-2">{study.industry}</div>
                      <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">{study.title}</h2>
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Challenge</h3>
                          <p className="text-[var(--foreground)]/80">{study.challenge}</p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Solution</h3>
                          <p className="text-[var(--foreground)]/80">{study.solution}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8">
                       <Link href="#" className="inline-flex items-center text-[var(--foreground)] font-medium group-hover:text-[var(--accent)] transition-colors">
                         Read Full Case Study <ArrowRight className="ml-2 w-4 h-4" />
                       </Link>
                    </div>
                  </div>
                  
                  <div className="relative bg-[var(--card)] rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-[var(--border)] overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] blur-3xl" />
                    </div>
                    <div className="relative z-10">
                      <div className="p-4 bg-[var(--accent)]/10 rounded-full mb-4 inline-flex">
                        {study.icon}
                      </div>
                      <div className="text-4xl font-bold text-[var(--foreground)] mb-2">{study.metric}</div>
                      <div className="text-[var(--muted-foreground)] text-sm">{study.result}</div>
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

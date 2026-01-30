import Link from "next/link";
import { Code, Layout, Server, Cloud, Cpu } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Services() {
  const services = [
    {
      title: "Product Design",
      icon: <Layout className="w-8 h-8 text-[var(--accent)]" />,
      what: "User-centric UI/UX design that bridges business goals with user needs.",
      who: "Companies looking to improve conversion rates, user retention, or launch new products.",
      outcome: "Intuitive interfaces that reduce churn and increase user engagement."
    },
    {
      title: "Web & Mobile Development",
      icon: <Code className="w-8 h-8 text-[var(--accent)]" />,
      what: "High-performance, scalable applications built for the modern web and mobile ecosystems.",
      who: "Brands needing robust digital products that perform flawlessly across all devices.",
      outcome: "Fast, responsive, and SEO-friendly applications that drive traffic and sales."
    },
    {
      title: "Backend & API Architecture",
      icon: <Server className="w-8 h-8 text-[var(--accent)]" />,
      what: "Secure, scalable server-side logic and API integrations.",
      who: "Enterprises with complex data requirements and high-volume transaction needs.",
      outcome: "Reliable infrastructure that supports millions of concurrent requests."
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-8 h-8 text-[var(--accent)]" />,
      what: "Automated infrastructure, CI/CD pipelines, and cloud migration strategies.",
      who: "Organizations wanting to reduce hosting costs and improve deployment speed.",
      outcome: "99.99% uptime, reduced operational costs, and faster time-to-market."
    },
    {
      title: "AI & Automation",
      icon: <Cpu className="w-8 h-8 text-[var(--accent)]" />,
      what: "Intelligent algorithms and workflow automation.",
      who: "Businesses looking to optimize operations and gain data-driven insights.",
      outcome: "Reduced manual labor, predictive analytics, and smarter decision making."
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
       <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <ScrollReveal>
           <div className="max-w-3xl">
             <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">Our Expertise.</h1>
             <p className="mt-6 text-xl text-[var(--muted-foreground)]">
               We deliver end-to-end software engineering services with a focus on quality, scalability, and business impact.
             </p>
           </div>
         </ScrollReveal>
       </section>

       <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex flex-col p-8 rounded-3xl bg-[var(--muted)]/50 border border-[var(--border)] hover:bg-[var(--muted)] hover:border-[var(--accent)] transition-all hover:-translate-y-1 group">
                  <div className="mb-6 p-3 bg-[var(--accent)]/10 rounded-xl w-fit group-hover:bg-[var(--accent)]/20 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{service.title}</h3>
                  
                  <div className="flex-1 space-y-6">
                    <div>
                      <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">What It Is</div>
                      <p className="text-[var(--muted-foreground)] text-sm">{service.what}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Who It&apos;s For</div>
                      <p className="text-[var(--muted-foreground)] text-sm">{service.who}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Business Outcome</div>
                      <p className="text-[var(--foreground)] text-sm font-medium">{service.outcome}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
         </div>
         <div className="mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)]"
            >
              Start a Project
            </Link>
         </div>
       </section>
    </div>
  );
}

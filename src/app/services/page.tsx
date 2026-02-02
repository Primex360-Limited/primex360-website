import Link from "next/link";
import { servicesData } from "@/lib/services";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Services() {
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
            {servicesData.map((service, i) => (
              <ScrollReveal key={service.slug} delay={i * 0.1}>
                 <Link href={`/services/${service.slug}`} className="block h-full">
                   <div className="flex flex-col p-8 rounded-3xl bg-[var(--muted)]/30 border border-[var(--border)] hover:bg-[var(--background)] hover:border-[var(--accent)] hover:shadow-2xl hover:shadow-[var(--accent)]/10 transition-all hover:-translate-y-2 group h-full">
                     <div className="mb-6 p-3 bg-[var(--accent)]/10 rounded-xl w-fit group-hover:bg-[var(--accent)]/20 transition-colors">
                       <service.icon className="w-8 h-8 text-[var(--accent)]" />
                     </div>
                    <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{service.title}</h3>
                    
                    <div className="flex-1 space-y-6">
                      <div>
                        <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">What It Is</div>
                        <p className="text-[var(--muted-foreground)] text-sm">{service.shortDescription}</p>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Overview</div>
                        <p className="text-[var(--muted-foreground)] text-sm line-clamp-3">{service.details.overview}</p>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Key Outcome</div>
                        <p className="text-[var(--foreground)] text-sm font-medium">{service.details.benefits[0]}</p>
                      </div>
                    </div>
                  </div>
                </Link>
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

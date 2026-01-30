import { CheckCircle } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function About() {
  return (
    <div className="bg-[var(--background)] min-h-screen">
       {/* Hero */}
       <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <ScrollReveal>
           <div className="max-w-3xl">
             <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl">We Are Primex360.</h1>
             <p className="mt-6 text-xl text-[var(--muted-foreground)]">
               A collective of senior engineers, designers, and strategists dedicated to building the next generation of enterprise software.
             </p>
           </div>
         </ScrollReveal>
       </section>

       {/* Mission */}
       <section className="py-12 border-y border-[var(--border)] bg-[var(--muted)]/20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Our Mission</h2>
               <p className="text-[var(--muted-foreground)] text-lg leading-relaxed">
                 To empower global organizations with software that is not just functional, but transformative. We believe in code that scales, design that inspires, and partnerships that last.
               </p>
             </div>
             <div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Why We Exist</h2>
                <p className="text-[var(--muted-foreground)] text-lg leading-relaxed">
                  The software industry is plagued by short-term thinking and technical debt. We exist to set a new standard for engineering excellence and strategic foresight.
                </p>
             </div>
           </div>
         </div>
       </section>

       {/* Values */}
       <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <ScrollReveal>
           <h2 className="text-3xl font-bold text-[var(--foreground)] mb-16 text-center">Our Core Values</h2>
         </ScrollReveal>
         <div className="grid md:grid-cols-3 gap-8">
           {[
             { title: "Excellence by Default", desc: "We don't cut corners. Every line of code and pixel is crafted with precision and intent." },
             { title: "Radical Transparency", desc: "No hidden costs, no jargon. We build trust through open communication and clear expectations." },
             { title: "Long-Term Vision", desc: "We build for the future. Our solutions are designed to scale and evolve with your business." }
           ].map((val, i) => (
             <ScrollReveal key={i} delay={i * 0.1}>
               <div className="p-8 rounded-3xl bg-[var(--muted)]/30 border border-[var(--border)]">
                 <h3 className="text-xl font-bold text-[var(--foreground)] mb-4">{val.title}</h3>
                 <p className="text-[var(--muted-foreground)]">{val.desc}</p>
               </div>
             </ScrollReveal>
           ))}
         </div>
       </section>

       {/* Philosophy */}
       <section className="py-24 border-t border-[var(--border)]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-[var(--foreground)] mb-8">Our Philosophy</h2>
            <p className="max-w-3xl mx-auto text-xl text-[var(--muted-foreground)] mb-12">
              We don&apos;t just hire employees; we curate a team of craftsmen. Our engineers and designers are leaders in their fields, driven by a passion for quality and innovation.
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {["Senior Talent Only", "Agile Methodology", "User-Centric Design", "Enterprise Security"].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-2 p-4 rounded-full bg-[var(--muted)]/50 border border-[var(--border)] text-[var(--foreground)] font-medium">
                  <CheckCircle className="w-5 h-5 text-[var(--accent)]" />
                  {item}
                </div>
              ))}
            </div>
         </div>
       </section>
    </div>
  );
}

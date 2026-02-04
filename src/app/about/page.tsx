
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Rocket, 
  Building2, 
  Layout, 
  ShieldCheck,
  Target,
  Lightbulb
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function About() {
  return (
    <div className="bg-[var(--background)] min-h-screen">
       {/* 1. Page Header */}
       <section className="relative section-spacing container-padding overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
            <Image
              src="/hero-bg-mountains.jpg"
              alt="Background"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
         </div>

         <div className="max-w-4xl mx-auto text-center relative z-10">
           <ScrollReveal>
             <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl md:text-6xl mb-6">
               About Primex 360
             </h1>
             <p className="text-xl md:text-2xl text-[var(--muted-foreground)] leading-relaxed">
               We build technology solutions that help businesses grow, operate efficiently, and scale confidently.
             </p>
           </ScrollReveal>
         </div>
       </section>

       {/* 2. Our Story */}
       <section className="section-spacing border-t border-[var(--border)] bg-[var(--background)]">
         <div className="max-w-7xl mx-auto container-padding">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
             <ScrollReveal>
               <div>
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-6">
                    <span>OUR STORY</span>
                 </div>
                 <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-6">
                   Who We Are
                 </h2>
                 <div className="space-y-6 text-lg text-[var(--muted-foreground)]">
                   <p>
                     Primex 360 is a technology solutions company focused on building scalable digital products, infrastructure systems, and business platforms for organizations across industries.
                   </p>
                   <p>
                     We partner with businesses to solve complex challenges through strong engineering, product thinking, and reliable execution.
                   </p>
                   <p>
                     Our work spans customer-facing applications, backend architecture, identity systems, communication infrastructure, and operational tools, all designed to meet modern business needs.
                   </p>
                 </div>
               </div>
             </ScrollReveal>

             <ScrollReveal delay={0.2}>
               <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-[var(--border)]">
                 <Image
                   src="/hero-bg-laptop.jpg"
                   alt="Primex 360 Team"
                   fill
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-black/10" />
               </div>
             </ScrollReveal>
           </div>
         </div>
       </section>

       {/* 3. Mission & Vision */}
       <section className="section-spacing bg-[var(--muted)]/20 border-y border-[var(--border)]">
         <div className="max-w-7xl mx-auto container-padding">
           <div className="grid md:grid-cols-2 gap-8">
             {/* Mission */}
            <ScrollReveal>
              <div className="h-full p-10 rounded-3xl bg-[var(--background)] border border-[var(--border)] shadow-sm hover:border-rose-500 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Our Mission</h2>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                  To empower businesses with technology solutions that are scalable, secure, and built for real-world growth.
                </p>
              </div>
            </ScrollReveal>

            {/* Vision */}
            <ScrollReveal delay={0.2}>
              <div className="h-full p-10 rounded-3xl bg-[var(--background)] border border-[var(--border)] shadow-sm hover:border-amber-500 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Our Vision</h2>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                  To become a trusted technology partner for businesses across Africa and beyond, delivering platforms and systems that enable innovation, compliance, and operational excellence.
                </p>
              </div>
            </ScrollReveal>
           </div>
         </div>
       </section>

       {/* 4. What Makes Us Different */}
       <section className="py-24 bg-[var(--background)]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <ScrollReveal>
             <div className="max-w-3xl mx-auto text-center mb-16">
               <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-6">
                 What Sets Us Apart
               </h2>
               <p className="text-xl text-[var(--muted-foreground)]">
                 At Primex 360, we don’t believe technology should be complicated, fragmented, or unreliable. We bring structure, clarity, and accountability to every project.
               </p>
             </div>
           </ScrollReveal>

           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               { icon: Layers, title: "Modular & Scalable Engineering", color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-200 dark:border-blue-900" },
               { icon: Building2, title: "Industry-Adaptable Solutions", color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-200 dark:border-purple-900" },
               { icon: BookOpen, title: "Clear Documentation & Delivery", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-900" },
               { icon: TrendingUp, title: "Long-Term Thinking Beyond MVPs", color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-200 dark:border-orange-900" },
               { icon: Users, title: "Strong Collaboration with Clients", color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-200 dark:border-pink-900" },
               { icon: CheckCircle2, title: "Reliable & Accountable Execution", color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-200 dark:border-cyan-900" }
             ].map((item, i) => (
               <ScrollReveal key={i} delay={i * 0.1}>
                 <div className={`flex items-center gap-4 p-6 rounded-2xl bg-[var(--background)] border hover:shadow-lg transition-all duration-300 group ${item.border}`}>
                   <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center border border-current/20`}>
                     <item.icon className="w-6 h-6" />
                   </div>
                   <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h3>
                 </div>
               </ScrollReveal>
             ))}
           </div>
         </div>
       </section>

       {/* 5. Who We Work With */}
       <section className="py-24 border-t border-[var(--border)] bg-[var(--muted)]/10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <ScrollReveal>
                <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl border border-[var(--border)]">
                   <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)]/20 to-transparent z-10" />
                   <Image
                     src="/hero-bg-code.jpg"
                     alt="Technology Partnership"
                     fill
                     className="object-cover"
                   />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div>
                   <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-8">
                     Who We Support
                   </h2>
                   <div className="space-y-6">
                     {[
                       { icon: Rocket, title: "Startups", desc: "Launching new digital products with speed and scalability.", color: "text-amber-500", bg: "bg-amber-500/10" },
                       { icon: Building2, title: "Enterprises", desc: "Modernizing legacy systems for efficiency and growth.", color: "text-blue-600", bg: "bg-blue-600/10" },
                       { icon: Layout, title: "Platform Builders", desc: "Businesses building platforms for customers and partners.", color: "text-indigo-500", bg: "bg-indigo-500/10" },
                       { icon: ShieldCheck, title: "Security-First Orgs", desc: "Organizations requiring secure onboarding and compliance.", color: "text-emerald-500", bg: "bg-emerald-500/10" }
                     ].map((item, i) => (
                       <div key={i} className="flex gap-4 group">
                         <div className="flex-shrink-0 mt-1">
                           <div className={`w-10 h-10 rounded-full ${item.bg} ${item.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                             <item.icon className="w-5 h-5" />
                           </div>
                         </div>
                         <div>
                           <h3 className="text-xl font-bold text-[var(--foreground)] group-hover:text-[var(--foreground)] transition-colors">{item.title}</h3>
                           <p className="text-[var(--muted-foreground)]">{item.desc}</p>
                         </div>
                       </div>
                     ))}
                   </div>
                   
                   <div className="mt-10 p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] shadow-sm">
                     <p className="text-lg font-medium text-[var(--foreground)] text-center">
                       "We are industry-neutral and solution-driven."
                     </p>
                   </div>
                </div>
              </ScrollReveal>
           </div>
         </div>
       </section>

       {/* 6. Closing CTA */}
       <section className="relative py-32 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
             <Image
               src="/hero-bg-cyber.jpg"
               alt="Background"
               fill
               className="object-cover opacity-20 dark:opacity-40"
             />
             <div className="absolute inset-0 bg-[var(--accent)]/5 mix-blend-overlay" />
             <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/80 to-[var(--background)]/90" />
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <ScrollReveal>
              <h2 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl mb-8">
                Let’s build technology that works, and scales.
              </h2>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Talk to Primex 360 <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </ScrollReveal>
          </div>
       </section>
    </div>
  );
}

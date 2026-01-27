import Link from "next/link";
import Image from "next/image";
import HeroMetrics from "@/components/HeroMetrics";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
 
 export default function Home() {
   return (
     <div className="bg-white dark:bg-black">
      <section className="relative mx-auto max-w-6xl px-4 py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              <span className="bg-gradient-to-r from-[#7c3aed] via-[#22d3ee] to-[#06b6d4] bg-clip-text text-transparent">
                We Build Digital Solutions That Drive Growth
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              From strategy to delivery, we create enterprise software solutions using cloud,
              automation and embedded AI.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-[#e6e6e6]"
              >
                Start Your Project
              </Link>
              <Link
                href="/solutions"
                className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
              >
                Explore Solutions
              </Link>
            </div>
          </div>
          <div className="relative h-64 w-full md:h-80">
            <Image
              src="/hero_image.jpg"
              alt="Primex360 hero"
              fill
              className="rounded-3xl object-cover"
              priority
            />
          </div>
        </div>
        <div className="mt-12">
          <HeroMetrics />
        </div>
      </section>
       <section className="mx-auto max-w-6xl px-4 pb-20">
         <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
           {[
             { title: "Cloud ERP", desc: "Unified operations with real-time analytics." },
             { title: "Finance", desc: "Automated billing, reporting and controls." },
             { title: "Collaboration", desc: "Streamlined projects and cross‑team workflows." },
             { title: "CRM", desc: "Personalized customer engagement using AI." },
             { title: "HCM", desc: "Manage talent and productivity at scale." },
             { title: "Supply Chain", desc: "Inventory, logistics and planning tools." },
           ].map((f) => (
             <div
               key={f.title}
               className="rounded-2xl border border-black/10 p-6 transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
             >
               <div className="text-base font-semibold">{f.title}</div>
               <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{f.desc}</p>
             </div>
           ))}
         </div>
       </section>
      <Projects />
      <Testimonials />
       <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="rounded-3xl px-8 py-12 text-white brand-gradient">
           <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:text-left">
             <div>
               <div className="text-2xl font-semibold md:text-3xl">Ready to reinvent how work gets done?</div>
               <p className="mt-3 max-w-xl text-sm opacity-80">
                 Partner with Primex360 to design and deliver intelligent enterprise applications.
               </p>
             </div>
             <Link
               href="/contact"
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-[#e6e6e6] md:mt-0"
             >
               Get in touch
             </Link>
           </div>
         </div>
       </section>
     </div>
   );
 }

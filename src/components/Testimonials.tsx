import Image from "next/image";

export default function Testimonials() {
   const items = [
     {
       quote:
         "Primex360 delivered a seamless ERP rollout that transformed our operations.",
       name: "Sarah Johnson",
       role: "COO, Apex Manufacturing",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=256&auto=format&fit=crop",
     },
     {
       quote:
         "The team integrated AI into our finance processes with measurable ROI.",
       name: "Michael Chen",
       role: "CFO, Horizon Finance",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop",
     },
     {
       quote:
         "Our collaboration tools improved cross‑team delivery and performance.",
       name: "Linda Marques",
       role: "VP Product, NovaTech",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9?q=80&w=256&auto=format&fit=crop",
     },
   ];
   return (
     <section className="mx-auto max-w-6xl px-4 py-24">
       <h2 className="text-center text-3xl font-semibold tracking-tight text-black dark:text-white">
         What Our Clients Say
       </h2>
       <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
         {items.map((t) => (
           <div
             key={t.name}
             className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#0f1224]"
           >
             <div className="text-2xl leading-8 text-zinc-900 dark:text-zinc-100">
               <span className="bg-gradient-to-r from-[#7c3aed] via-[#22d3ee] to-[#06b6d4] bg-clip-text text-transparent">
                 “{t.quote}”
               </span>
             </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={t.avatar} alt={t.name} fill className="object-cover" />
              </div>
               <div>
                 <div className="text-sm font-semibold">{t.name}</div>
                 <div className="text-xs text-zinc-600 dark:text-zinc-400">
                   {t.role}
                 </div>
               </div>
             </div>
             <div className="mt-4 text-[#f59e0b]">
               {"★".repeat(t.rating)}
             </div>
           </div>
         ))}
       </div>
     </section>
   );
 }

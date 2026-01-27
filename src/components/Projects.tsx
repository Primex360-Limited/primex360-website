 import Image from "next/image";
 import Link from "next/link";
 
 export default function Projects() {
   const items = [
     {
       title: "FinTech Dashboard",
       href: "/projects/fintech-dashboard",
       img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1080&auto=format&fit=crop",
     },
     {
       title: "E‑Commerce Platform",
       href: "/projects/ecommerce-platform",
       img: "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1080&auto=format&fit=crop",
     },
     {
       title: "Healthcare App",
       href: "/projects/healthcare-app",
       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1080&auto=format&fit=crop",
     },
   ];
   return (
     <section className="mx-auto max-w-6xl px-4 py-24">
       <div className="flex items-end justify-between">
         <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
           Featured Projects
         </h2>
         <Link href="/projects" className="text-sm opacity-70 hover:opacity-100">
           View all projects
         </Link>
       </div>
       <div className="mt-10 grid gap-6 md:grid-cols-3">
         {items.map((p) => (
           <Link
             key={p.title}
             href={p.href}
             className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition dark:border-white/15 dark:bg-[#0f1224]"
           >
             <div className="relative h-40 w-full">
               <Image
                 src={p.img}
                 alt={p.title}
                 fill
                 className="object-cover transition-transform duration-300 group-hover:scale-105"
               />
             </div>
             <div className="p-6">
               <div className="text-base font-semibold">{p.title}</div>
               <div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                 Explore case study
               </div>
             </div>
           </Link>
         ))}
       </div>
     </section>
   );
 }

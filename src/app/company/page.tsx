 export default function Company() {
   return (
     <div className="mx-auto max-w-6xl px-4 py-16">
       <h1 className="text-3xl font-semibold tracking-tight">Company</h1>
       <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
         Primex360 builds AI powered enterprise software solutions. Trusted by partners and customers globally.
       </p>
       <div className="mt-8 grid gap-6 md:grid-cols-3">
         {[
           { title: "Mission", desc: "Transform business processes with intelligent applications." },
           { title: "Values", desc: "Customer centric, reliable, secure and performance focused." },
           { title: "Team", desc: "Experienced engineers, designers and product leaders." },
         ].map((b) => (
           <div key={b.title} className="rounded-2xl border border-black/10 p-6 dark:border-white/15">
             <div className="text-base font-semibold">{b.title}</div>
             <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{b.desc}</p>
           </div>
         ))}
       </div>
     </div>
   );
 }

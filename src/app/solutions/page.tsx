 export default function Solutions() {
   const items = [
     { title: "InvexERP", desc: "Cloud ERP tools with generative AI." },
     { title: "InvexOne", desc: "Financial management and accounting tools." },
     { title: "Fexspace", desc: "Productivity and collaboration suite." },
     { title: "Incless", desc: "Paperless forms and approvals." },
   ];
   return (
     <div className="mx-auto max-w-6xl px-4 py-16">
       <h1 className="text-3xl font-semibold tracking-tight">Solutions</h1>
       <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
         Reinvent your business ecosystem with a network of intelligent enterprise applications.
       </p>
       <div className="mt-8 grid gap-6 sm:grid-cols-2">
         {items.map((it) => (
           <div key={it.title} className="rounded-2xl border border-black/10 p-6 dark:border-white/15">
             <div className="text-base font-semibold">{it.title}</div>
             <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{it.desc}</p>
           </div>
         ))}
       </div>
     </div>
   );
 }

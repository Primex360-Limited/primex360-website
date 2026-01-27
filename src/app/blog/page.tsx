 import Link from "next/link";
 
 export default function Blog() {
   const posts = [
     { slug: "intelligent-erp", title: "Intelligent ERP for modern businesses" },
     { slug: "ai-collaboration", title: "Using AI to streamline collaboration" },
     { slug: "finance-automation", title: "Automating finance operations safely" },
   ];
   return (
     <div className="mx-auto max-w-6xl px-4 py-16">
       <h1 className="text-3xl font-semibold tracking-tight">Insights</h1>
       <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
         Articles and updates on enterprise software, AI and productivity.
       </p>
       <div className="mt-8 grid gap-6 sm:grid-cols-2">
         {posts.map((p) => (
           <Link
             key={p.slug}
             href={`/blog/${p.slug}`}
             className="rounded-2xl border border-black/10 p-6 transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
           >
             <div className="text-base font-semibold">{p.title}</div>
             <div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">Coming soon</div>
           </Link>
         ))}
       </div>
     </div>
   );
 }

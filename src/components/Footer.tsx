 import Link from "next/link";
 
 export default function Footer() {
   return (
     <footer className="border-t border-black/10 bg-white dark:border-white/15 dark:bg-black">
       <div className="mx-auto max-w-6xl px-4 py-10">
         <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
           <div className="max-w-sm">
             <div className="text-lg font-semibold">Primex360</div>
             <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
               AI powered enterprise software solutions for modern businesses.
             </p>
           </div>
           <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
             <div>
               <div className="text-sm font-semibold">Company</div>
               <ul className="mt-3 space-y-2 text-sm">
                 <li><Link href="/company" className="hover:opacity-80">About</Link></li>
                 <li><Link href="/contact" className="hover:opacity-80">Contact</Link></li>
                 <li><Link href="/blog" className="hover:opacity-80">Blog</Link></li>
               </ul>
             </div>
             <div>
               <div className="text-sm font-semibold">Solutions</div>
               <ul className="mt-3 space-y-2 text-sm">
                 <li><Link href="/solutions" className="hover:opacity-80">ERP</Link></li>
                 <li><Link href="/solutions" className="hover:opacity-80">Finance</Link></li>
                 <li><Link href="/solutions" className="hover:opacity-80">Collaboration</Link></li>
               </ul>
             </div>
             <div>
               <div className="text-sm font-semibold">Legal</div>
               <ul className="mt-3 space-y-2 text-sm">
                 <li><Link href="/legal/privacy" className="hover:opacity-80">Privacy</Link></li>
                 <li><Link href="/legal/terms" className="hover:opacity-80">Terms</Link></li>
               </ul>
             </div>
           </div>
         </div>
         <div className="mt-10 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
           <div>© {new Date().getFullYear()} Primex360. All rights reserved.</div>
           <div className="flex gap-4">
             <Link href="https://twitter.com" className="hover:opacity-80">Twitter</Link>
             <Link href="https://linkedin.com" className="hover:opacity-80">LinkedIn</Link>
           </div>
         </div>
       </div>
     </footer>
   );
 }

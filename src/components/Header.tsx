 "use client";
 
 import Link from "next/link";
 import { useState } from "react";
 
 export default function Header() {
   const [open, setOpen] = useState(false);
   return (
     <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/15 dark:bg-black/60">
       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
         <Link href="/" className="flex items-center gap-2">
           <span className="text-lg font-semibold tracking-tight">Primex360</span>
         </Link>
         <nav className="hidden gap-8 md:flex">
           <Link href="/solutions" className="text-sm font-medium hover:opacity-80">
             Solutions
           </Link>
           <Link href="/company" className="text-sm font-medium hover:opacity-80">
             Company
           </Link>
           <Link href="/blog" className="text-sm font-medium hover:opacity-80">
             Blog
           </Link>
           <Link href="/contact" className="text-sm font-medium hover:opacity-80">
             Contact
           </Link>
         </nav>
         <div className="flex items-center gap-3">
           <Link
             href="/contact"
             className="hidden rounded-full bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-[#e6e6e6] md:inline-flex"
           >
             Talk to us
           </Link>
           <button
             aria-label="Toggle menu"
             className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-black/10 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5 md:hidden"
             onClick={() => setOpen((v) => !v)}
           >
             <span className="text-sm">Menu</span>
           </button>
         </div>
       </div>
       {open && (
         <div className="border-t border-black/10 bg-white dark:border-white/15 dark:bg-black md:hidden">
           <div className="mx-auto grid max-w-6xl gap-2 px-4 py-3">
             <Link href="/solutions" className="rounded-md px-2 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>
               Solutions
             </Link>
             <Link href="/company" className="rounded-md px-2 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>
               Company
             </Link>
             <Link href="/blog" className="rounded-md px-2 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>
               Blog
             </Link>
             <Link href="/contact" className="rounded-md px-2 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>
               Contact
             </Link>
           </div>
         </div>
       )}
     </header>
   );
 }

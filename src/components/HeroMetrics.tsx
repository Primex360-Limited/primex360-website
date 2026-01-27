 "use client";
 
 import { useEffect, useState } from "react";
 
 function useCountUpOnMount(target: number, duration = 1200) {
   const [value, setValue] = useState(0);
   useEffect(() => {
     const start = performance.now();
     const tick = (t: number) => {
       const p = Math.min(1, (t - start) / duration);
       setValue(Math.round(p * target));
       if (p < 1) requestAnimationFrame(tick);
     };
     requestAnimationFrame(tick);
   }, [target, duration]);
   return value;
 }
 
 export default function HeroMetrics() {
   const a = useCountUpOnMount(150);
   const b = useCountUpOnMount(50);
   const c = useCountUpOnMount(10);
   const d = useCountUpOnMount(99);
   return (
     <div className="grid gap-6 text-center sm:grid-cols-2 md:grid-cols-4 md:text-left">
       <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white dark:bg-white/10 dark:text-black">
         <div className="text-3xl font-semibold">{a}+</div>
         <div className="mt-1 text-xs opacity-80">Projects delivered</div>
       </div>
       <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white dark:bg-white/10 dark:text-black">
         <div className="text-3xl font-semibold">{b}+</div>
         <div className="mt-1 text-xs opacity-80">Clients globally</div>
       </div>
       <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white dark:bg-white/10 dark:text-black">
         <div className="text-3xl font-semibold">{c}+</div>
         <div className="mt-1 text-xs opacity-80">Years of innovation</div>
       </div>
       <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white dark:bg-white/10 dark:text-black">
         <div className="text-3xl font-semibold">{d}%</div>
         <div className="mt-1 text-xs opacity-80">Satisfaction rate</div>
       </div>
     </div>
   );
 }

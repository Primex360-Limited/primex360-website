 "use client";
 
 import { useState } from "react";
 
 export default function Contact() {
   const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
   const [message, setMessage] = useState("");
 
   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
     e.preventDefault();
     const form = e.currentTarget;
     const formData = new FormData(form);
     const payload = Object.fromEntries(formData.entries());
     setStatus("loading");
     setMessage("");
     try {
       const res = await fetch("/api/contact", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(payload),
       });
       const out = await res.json();
       if (!res.ok) {
         setStatus("error");
         setMessage(out.error || "Something went wrong");
       } else {
         setStatus("success");
         setMessage(out.message || "Thanks, we’ll be in touch shortly.");
         form.reset();
       }
     } catch {
       setStatus("error");
       setMessage("Network error");
     }
   }
 
   return (
     <div className="mx-auto max-w-6xl px-4 py-16">
       <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
       <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
         Tell us about your goals and we’ll reach out.
       </p>
       <form onSubmit={onSubmit} className="mt-8 grid max-w-2xl gap-4">
         <div className="grid gap-3 sm:grid-cols-2">
           <input
             name="name"
             required
             placeholder="Full name"
             className="h-11 rounded-md border border-black/10 px-3 dark:border-white/15"
           />
           <input
             name="email"
             required
             type="email"
             placeholder="Work email"
             className="h-11 rounded-md border border-black/10 px-3 dark:border-white/15"
           />
         </div>
         <input
           name="company"
           placeholder="Company"
           className="h-11 rounded-md border border-black/10 px-3 dark:border-white/15"
         />
         <textarea
           name="message"
           required
           placeholder="What can we help you achieve?"
           rows={5}
           className="rounded-md border border-black/10 px-3 py-2 dark:border-white/15"
         />
         <button
           type="submit"
           disabled={status === "loading"}
           className="inline-flex w-fit items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#e6e6e6]"
         >
           {status === "loading" ? "Sending…" : "Send message"}
         </button>
         {message && (
           <div
             className={
               status === "error"
                 ? "text-sm text-red-600"
                 : "text-sm text-green-600"
             }
           >
             {message}
           </div>
         )}
       </form>
     </div>
   );
 }

import Image from "next/image";

export default function Testimonials() {
   const items = [
     {
       quote:
         "Primex360 built our betting platform with incredible attention to detail. The system handles millions of transactions seamlessly and our user experience has never been better.",
       name: "Chukwuemeka Okafor",
       role: "CTO, Betchief.ng",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
     },
     {
       quote:
         "The real estate management platform Primex360 developed for us has revolutionized how we handle properties. Our team's productivity increased by 40% and client satisfaction is at an all-time high.",
       name: "Amina Bello",
       role: "Operations Director, Villanova Realty",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
     },
     {
       quote:
         "Working with Primex360 transformed our digital infrastructure. Their expertise in fintech solutions helped us scale from startup to market leader. The platform is robust, secure, and user-friendly.",
       name: "Tunde Adeyemi",
       role: "Founder & CEO, BetPanda",
       rating: 5,
       avatar:
         "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
     },
   ];
   return (
     <section className="mx-auto max-w-6xl container-padding section-spacing">
      <h2 className="text-center text-3xl font-semibold tracking-tight text-[var(--foreground)]">
        What Our Clients Say
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {items.map((t) => (
          <div
            key={t.name}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
          >
            <div className="text-2xl leading-8 text-[var(--foreground)]">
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
                <div className="text-xs text-[var(--muted-foreground)]">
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

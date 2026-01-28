"use client";

const companies = [
  // { name: "MTN", logo: "/logos/mtn.png" },
  { name: "Flutterwave", logo: "/logos/flutterwave.png" },
  { name: "GTBank", logo: "/logos/gtbank.png" },
  // { name: "Zenith Bank", logo: "/logos/zenithbank.png" },
  { name: "Paystack", logo: "/logos/paystack.png" },
  // { name: "Access Bank", logo: "/logos/accessbank.png" },
  { name: "UBA", logo: "/logos/uba.png" },
  { name: "Interswitch", logo: "/logos/interswitch.png" },
  { name: "Jumia", logo: "/logos/jumia.png" },
  { name: "Airtel", logo: "/logos/airtel.png" },
];

export function ClientsSection() {
  return (
    <section className="py-16 border-b border-[var(--border)] bg-[var(--muted)]/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <h2 className="text-sm font-semibold tracking-wider text-[var(--accent)] uppercase mb-3">
            Our Partners & Clients
          </h2>
        <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">
          Trusted by Leading Companies
        </h3>
        <p className="text-[var(--muted-foreground)] max-w-2xl mx-auto">
          We build long-term partnerships with ambitious brands to deliver scalable solutions.
        </p>
      </div>

      <div className="group relative flex overflow-hidden w-full select-none">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--background)] to-transparent z-10 hidden sm:block"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--background)] to-transparent z-10 hidden sm:block"></div>

        {/* Marquee Track */}
        <div className="flex animate-marquee whitespace-nowrap">
          {/* First Set */}
          <div className="flex items-center space-x-16 mx-8">
            {companies.map((company, index) => (
              <div
                key={`${company.name}-1-${index}`}
                className="flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-110"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-16 w-auto object-contain max-w-[150px]"
                />
              </div>
            ))}
          </div>

          {/* Duplicate Set for Loop */}
          <div className="flex items-center space-x-16 mx-8">
            {companies.map((company, index) => (
              <div
                key={`${company.name}-2-${index}`}
                className="flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-110"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-16 w-auto object-contain max-w-[150px]"
                />
              </div>
            ))}
          </div>
           {/* Third Set for Loop (Safety for wide screens) */}
           <div className="flex items-center space-x-16 mx-8">
            {companies.map((company, index) => (
              <div
                key={`${company.name}-3-${index}`}
                className="flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-110"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-16 w-auto object-contain max-w-[150px]"
                />
              </div>
            ))}
          </div>
           {/* Fourth Set for Loop (Safety for wide screens) */}
           <div className="flex items-center space-x-16 mx-8">
            {companies.map((company, index) => (
              <div
                key={`${company.name}-4-${index}`}
                className="flex items-center justify-center opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-110"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-16 w-auto object-contain max-w-[150px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

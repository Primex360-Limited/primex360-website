import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/lib/services";
import { ScrollReveal } from "@/components/ScrollReveal";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[var(--background)] opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--muted)]/20 to-[var(--background)]"></div>
        </div>

        <Link 
          href="/services"
          className="absolute top-24 left-4 md:left-8 z-20 inline-flex items-center justify-center p-2 text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors rounded-full hover:bg-[var(--accent)]/10"
          aria-label="Back to What We Do"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] mb-6">
            <Icon className="w-8 h-8" />
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl mb-6">
            {service.title}
          </h1>
          
          <p className="text-xl text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
            {service.description}
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">Overview</h2>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                  {service.details.overview}
                </p>
              </div>
              <div className="bg-[var(--card)] p-8 rounded-3xl border border-[var(--border)] shadow-sm">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  {service.details.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span className="text-[var(--foreground)] font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)]">Capabilities & Features</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.details.features.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-[var(--muted)]/50 border border-[var(--border)] hover:border-[var(--accent)] transition-colors h-full">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)] mb-4"></div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">{feature}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--background)] border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">
            Ready to scale your {service.title.toLowerCase()}?
          </h2>
          <p className="text-lg text-[var(--muted-foreground)] mb-10">
            Let's discuss how we can help you achieve your business goals.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-[var(--accent)]/20 hover:scale-105"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}

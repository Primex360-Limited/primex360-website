import Link from "next/link";
import { CheckCircle2, MessageSquare, Mail, Smartphone, Bell, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function CommunicationMessagingPage() {
  const features = [
    {
      title: "Multi-Channel Support",
      description: "Unified API for SMS, Email, WhatsApp, and Push Notifications.",
      icon: MessageSquare
    },
    {
      title: "OTP & 2FA Delivery",
      description: "High-priority routes ensuring instant delivery of One-Time Passwords.",
      icon: Smartphone
    },
    {
      title: "Transactional Email",
      description: "Reliable email infrastructure for receipts, alerts, and system notifications.",
      icon: Mail
    },
    {
      title: "Real-time Alerts",
      description: "Instant push notifications and webhooks for critical system events.",
      icon: Bell
    }
  ];

  return (
    <div className="bg-[var(--background)] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              <span>Instant Delivery</span>
            </div>
            <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl mb-6">
              Communication & Messaging OTP.
            </h1>
            <p className="text-xl text-[var(--muted-foreground)] leading-relaxed">
              Reliable communication infrastructure for modern businesses. Ensure your messages reach your users instantly across SMS, Email, WhatsApp, and notification channels.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[var(--foreground)] mb-6">Connect with Confidence</h2>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed mb-6">
                  Fragmented communication channels lead to poor user engagement and missed critical alerts. 
                  Our unified messaging solutions ensure that your critical information is delivered instantly and reliably.
                </p>
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                  Whether it's a login OTP, a transaction receipt, or a marketing campaign, we provide the infrastructure to handle it all at scale.
                </p>
              </div>
              <div className="bg-[var(--card)] p-8 rounded-3xl border border-[var(--border)] shadow-sm">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  {[
                    "99.9% Delivery Rates",
                    "Global Reach & Connectivity",
                    "Unified API for All Channels",
                    "Real-time Analytics & Reporting",
                    "Scalable Infrastructure"
                  ].map((benefit, i) => (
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
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)]">Features</h2>
            <p className="mt-4 text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Everything you need to communicate effectively with your users.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:shadow-lg group">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center mb-6 group-hover:bg-[var(--accent)]/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-[var(--accent)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3">{feature.title}</h3>
                  <p className="text-[var(--muted-foreground)]">{feature.description}</p>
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
            Start communicating better.
          </h2>
          <p className="text-lg text-[var(--muted-foreground)] mb-10">
            Integrate our messaging solutions into your platform today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] shadow-lg shadow-[var(--accent)]/20 hover:scale-105"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
}

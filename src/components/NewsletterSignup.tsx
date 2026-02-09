"use client";

import { useState, useEffect } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { useToast } from "./Toast";
import { ScrollReveal } from "./ScrollReveal";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [mounted, setMounted] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Validate email
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address", "error");
      setStatus("idle");
      return;
    }

    // Integrate with Newsletter API
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      setStatus("success");
      showToast("Successfully subscribed! Check your email for confirmation.", "success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error("Newsletter error:", error);
      showToast(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
        "error"
      );
      setStatus("idle");
    }
  };

  return (
    <ScrollReveal>
      <section className="section-spacing bg-gradient-to-br from-[var(--accent)]/10 via-[var(--muted)]/30 to-[var(--accent)]/5 border-y border-[var(--border)]">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--accent)]/10 mb-6">
            <Mail className="w-8 h-8 text-[var(--accent)]" />
          </div>
          <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl mb-4">
            Stay Ahead of the Curve
          </h2>
          <p className="text-lg text-[var(--muted-foreground)] mb-8 max-w-2xl mx-auto">
            Get insights on enterprise software, digital transformation, and industry trends delivered to your inbox.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto" suppressHydrationWarning>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                {mounted ? (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    disabled={status === "loading" || status === "success"}
                    className="w-full px-4 py-3 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent disabled:opacity-50"
                  />
                ) : (
                  <div className="w-full px-4 py-3 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)]">
                    Enter your email
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={!mounted || status === "loading" || status === "success"}
                className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-semibold hover:bg-[var(--accent-dark)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                suppressHydrationWarning
              >
                {!mounted ? (
                  "Subscribe"
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Subscribed!
                  </>
                ) : status === "loading" ? (
                  "Subscribing..."
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>
            <p className="mt-4 text-xs text-[var(--muted-foreground)]">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </form>
        </div>
      </section>
    </ScrollReveal>
  );
}

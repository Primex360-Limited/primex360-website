"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "@/components/Toast";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { showToast } = useToast();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"), // Fixed: Matches the input id="company"
        message: formData.get("message"),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      showToast("Message sent successfully! We'll get back to you soon.", "success");
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
      showToast("Failed to send message. Please try again or email us directly.", "error");
    } finally {
      // Reset status after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <div className="bg-[var(--background)] min-h-screen">
      <section className="section-spacing container-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-bold text-[var(--foreground)] sm:text-5xl lg:text-6xl">Let&apos;s Talk.</h1>
            <p className="mt-6 text-xl text-[var(--muted-foreground)]">
              Have a project in mind? We&apos;d love to hear from you. Tell us about your goals and we&apos;ll help you achieve them.
            </p>
            
            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-[var(--accent)] mt-1" />
                <div>
                  <h3 className="text-[var(--foreground)] font-medium">Email Us</h3>
                  <p className="text-[var(--muted-foreground)]">info@primex360.com</p>
                  <p className="text-xs text-[var(--muted-foreground)]/80 mt-1">We&apos;ll get back to you within 24 hours.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[var(--accent)] mt-1" />
                <div>
                  <h3 className="text-[var(--foreground)] font-medium">Visit Us</h3>
                  <p className="text-[var(--muted-foreground)]">16b Adeleke Adedoyin street, VI, Lagos</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-[var(--accent)] mt-1" />
                <div>
                  <h3 className="text-[var(--foreground)] font-medium">Call Us</h3>
                  <p className="text-[var(--muted-foreground)]">09160010269</p>
                  <p className="text-xs text-[var(--muted-foreground)]/80 mt-1">Mon-Fri from 9am to 6pm EST.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[var(--muted)]/30 p-8 rounded-3xl border border-[var(--border)]">
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  placeholder="Your Company Ltd."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">Project Description</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  placeholder="Tell us a bit about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="w-full bg-[var(--accent)] text-white font-bold py-4 rounded-lg hover:bg-[var(--accent-dark)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

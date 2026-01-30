"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Solutions", href: "/solutions" },
    { name: "Services", href: "/services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--background)]/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Primex360 Home">
          {/* Light Mode Logo */}
          <Image 
            src="/PRIMEX360.svg" 
            alt="Primex360 Logo" 
            width={120} 
            height={58} 
            className="h-10 w-auto dark:hidden"
            priority
            unoptimized
          />
          {/* Dark Mode Logo */}
          <Image 
            src="/black_Logo.png" 
            alt="Primex360 Logo" 
            width={120} 
            height={58} 
            className="hidden h-10 w-auto dark:block"
            priority
            unoptimized
          />
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex md:gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)] md:inline-flex"
          >
            Get in Touch
          </Link>
          
          <button
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-md p-2 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--foreground)] md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="md:hidden" aria-label="Mobile navigation">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3 bg-[var(--background)] border-b border-[var(--border)]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
                href="/contact"
                className="block w-full text-center rounded-md bg-[var(--accent)] mt-4 px-3 py-2 text-base font-semibold text-white hover:bg-[var(--accent-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
                onClick={() => setOpen(false)}
              >
                Get in Touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

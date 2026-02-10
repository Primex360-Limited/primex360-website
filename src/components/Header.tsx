"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { servicesData } from "@/lib/services";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const navLinks = [
    // "Solutions" handled by dropdown
    // "What We Do" is handled separately due to dropdown
    // "Resources" handled by dropdown
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--background)]/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between container-padding">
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
        <nav className="hidden md:flex md:gap-8 items-center" aria-label="Main navigation">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded"
          >
            Home
          </Link>

          {/* What We Do Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--foreground)] focus:outline-none">
              What We Do
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full pt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-[var(--background)] border border-[var(--border)] rounded-xl shadow-lg p-2 flex flex-col gap-1 overflow-hidden">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Solutions Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--foreground)] focus:outline-none">
              Solutions
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full pt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-[var(--background)] border border-[var(--border)] rounded-xl shadow-lg p-2 flex flex-col gap-1 overflow-hidden">
                <Link
                   href="/solutions"
                   className="block px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                >
                   All Solutions
                </Link>
                <div className="h-px bg-[var(--border)] my-1" />
                <Link
                  href="/solutions/identity-verification"
                  className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                >
                  Identity Verification
                </Link>
                <Link
                  href="/solutions/communication-messaging"
                  className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                >
                  Communication & Messaging
                </Link>
              </div>
            </div>
          </div>

          {/* Resources Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--foreground)] focus:outline-none">
              Resources
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full pt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-[var(--background)] border border-[var(--border)] rounded-xl shadow-lg p-2 flex flex-col gap-1 overflow-hidden">
                <Link
                  href="/case-studies"
                  className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                >
                  Case Studies
                </Link>
                <Link
                  href="/faq"
                  className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </div>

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
        <nav className="md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto" aria-label="Mobile navigation">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3 bg-[var(--background)] border-b border-[var(--border)]">
            
            <Link
              href="/"
              className="block rounded-md px-3 py-2 text-base font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            {/* Mobile What We Do Dropdown */}
            <div>
              <button 
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              >
                What We Do
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileServicesOpen && (
                <div className="pl-6 space-y-1 mt-1 border-l-2 border-[var(--border)] ml-3">
                  {servicesData.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      onClick={() => setOpen(false)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Solutions Dropdown */}
            <div>
              <button 
                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              >
                Solutions
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileSolutionsOpen && (
                <div className="pl-6 space-y-1 mt-1 border-l-2 border-[var(--border)] ml-3">
                  <Link
                    href="/solutions/identity-verification"
                    className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    onClick={() => setOpen(false)}
                  >
                    Identity Verification
                  </Link>
                  <Link
                    href="/solutions/communication-messaging"
                    className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    onClick={() => setOpen(false)}
                  >
                    Communication & Messaging
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Resources Dropdown */}
            <div>
              <button 
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileResourcesOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileResourcesOpen && (
                <div className="pl-6 space-y-1 mt-1 border-l-2 border-[var(--border)] ml-3">
                  <Link
                    href="/case-studies"
                    className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    onClick={() => setOpen(false)}
                  >
                    Case Studies
                  </Link>
                  <Link
                    href="/faq"
                    className="block px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    onClick={() => setOpen(false)}
                  >
                    FAQ
                  </Link>
                </div>
              )}
            </div>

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

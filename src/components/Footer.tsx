import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] text-sm">
      <div className="mx-auto max-w-7xl container-padding py-12 lg:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2">
              <Image 
                src="/PRIMEX360.svg" 
                alt="Primex360 Logo" 
                width={100} 
                height={48} 
                className="h-12 w-auto dark:hidden"
                unoptimized
              />
              <Image 
                src="/black_Logo.png" 
                alt="Primex360 Logo" 
                width={100} 
                height={48} 
                className="hidden h-12 w-auto dark:block"
                unoptimized
              />
            </Link>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Global software consultancy building premium digital solutions. 
              We transform ambitious ideas into enterprise-grade reality.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12">
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">About Us</Link></li>
                <li><Link href="/case-studies" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Case Studies</Link></li>
                <li><Link href="/contact" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">Solutions</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/solutions/identity-verification" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Identity Verification</Link></li>
                <li><Link href="/solutions/communication-messaging" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Communication Systems</Link></li>
                <li><Link href="/solutions" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Fintech Solutions</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--foreground)]">Services</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/services/ai-automation" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">AI & Automation</Link></li>
                <li><Link href="/services/product-design" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Product Design</Link></li>
                <li><Link href="/services/platform-infrastructure-engineering" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Platform Engineering</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/legal/privacy" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Privacy Policy</Link></li>
                <li><Link href="/legal/terms" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-[var(--muted-foreground)]">
            &copy; {currentYear} Primex360 Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Twitter</Link>
            <Link href="https://www.linkedin.com/company/primex360/" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">LinkedIn</Link>
            <Link href="https://www.instagram.com/primex.3.6.0?igsh=bGdueHRhdXRiaTM5" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Instagram</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

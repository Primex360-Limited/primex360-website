"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Analytics Component
 * 
 * To use:
 * 1. For Vercel Analytics: Install @vercel/analytics and uncomment the import
 * 2. For Google Analytics: Add your GA4 measurement ID to .env.local
 * 3. For Plausible: Add your domain to .env.local
 * 
 * Example .env.local:
 * NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN=primex360.com
 */

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Track page views
    if (typeof window !== "undefined") {
      // Google Analytics 4
      if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
        // @ts-ignore
        if (window.gtag) {
          // @ts-ignore
          window.gtag("config", process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
            page_path: pathname,
          });
        }
      }

      // Plausible Analytics (privacy-friendly)
      if (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) {
        // @ts-ignore
        if (window.plausible) {
          // @ts-ignore
          window.plausible("pageview");
        }
      }

      // Custom event tracking
      const trackEvent = (eventName: string, properties?: Record<string, any>) => {
        // Google Analytics
        // @ts-ignore
        if (window.gtag) {
          // @ts-ignore
          window.gtag("event", eventName, properties);
        }
        // Plausible
        // @ts-ignore
        if (window.plausible) {
          // @ts-ignore
          window.plausible(eventName, { props: properties });
        }
      };

      // Track important interactions
      document.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('a[href="/contact"]')) {
          trackEvent("contact_click", { location: pathname });
        }
        if (target.closest('a[href="/case-studies"]')) {
          trackEvent("case_studies_click", { location: pathname });
        }
      });
    }
  }, [pathname]);

  return null;
}

// Google Analytics Script Loader
export function GoogleAnalytics() {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}

// Plausible Analytics Script Loader
export function PlausibleAnalytics() {
  if (!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) return null;

  return (
    <script
      defer
      data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
      src="https://plausible.io/js/script.js"
    />
  );
}

 import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/Toast";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { CookieConsent } from "@/components/CookieConsent";
import { StructuredData } from "@/components/StructuredData";
import { Analytics } from "@/components/Analytics";
import { LiveChatWidget } from "@/components/LiveChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Primex360 — Enterprise Software Solutions",
    template: "%s — Primex360",
  },
  description:
    "AI powered enterprise software solutions for modern businesses.",
  icons: {
    icon: [{ url: "/PRIMEX360.svg" }],
    apple: [{ url: "/PRIMEX360.svg" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Primex360 — Enterprise Software Solutions",
    description:
      "AI powered enterprise software solutions for modern businesses.",
    url: "https://primex360.com",
    siteName: "Primex360",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Primex360",
    description:
      "AI powered enterprise software solutions for modern businesses.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Primex360",
  },
  other: {
    "theme-color": "#FF0000",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)] min-h-screen`}
      >
        <StructuredData type="Organization" />
        <StructuredData type="WebSite" />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <Script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ToastProvider>
              <Analytics />
              <Header />
              <main className="min-h-[calc(100vh-160px)]">{children}</main>
              <Footer />
              <CookieConsent />
              <LiveChatWidget />
            </ToastProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}

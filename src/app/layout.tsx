 import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";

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
  },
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-[calc(100vh-160px)]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

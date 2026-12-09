import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/lib/config";
import { rcilContent } from "@/lib/content";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${siteConfig.orgShort} — ${siteConfig.tagline}`,
  description: rcilContent.hero.sub,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: "/",
    siteName: siteConfig.orgName,
    title: `${siteConfig.orgShort} — ${siteConfig.tagline}`,
    description: rcilContent.hero.sub,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.orgShort} — ${siteConfig.tagline}`,
    description: rcilContent.hero.sub,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.orgName,
    alternateName: siteConfig.orgShort,
    description: rcilContent.hero.sub,
    url: siteConfig.siteUrl,
    email: siteConfig.contactEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kigali",
      addressCountry: "RW",
    },
    sameAs: siteConfig.socials.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-[var(--color-paper)] text-[var(--color-navy)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#17202A] focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-[#FAF9F5] focus:shadow-lg"
        >
          Skip to content
        </a>

        <div aria-hidden="true" className="paper-grain fixed inset-0 z-0" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        {children}
        <Toaster />
      </body>
    </html>
  );
}

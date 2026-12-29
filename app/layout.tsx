import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ORG, SCHEMA_IDS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0f4c81",
  width: "device-width",
  initialScale: 1,
};

const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const organization = {
  "@type": "InsuranceAgency",
  "@id": SCHEMA_IDS.organization,
  name: ORG.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  telephone: ORG.phone,
  email: ORG.email,
  areaServed: "US",
  knowsAbout: [
    "Medicare Supplement insurance",
    "Medigap rate filings",
    "Medigap premium comparison",
  ],
  publishingPrinciples: `${SITE.url}/methodology`,
  logo: `${SITE.url}/favicon.svg`,
  founder: { "@id": SCHEMA_IDS.author },
  /**
   * The agency's other properties. This is an entity statement, not a link
   * campaign: it tells search and answer engines that these sites are one
   * organisation, so a citation of any of them resolves to the same agency.
   * The sites are separately useful — state-specific Medicare guidance there,
   * national rate-filing research here — and none is a duplicate of another.
   */
  sameAs: [
    "https://www.medicareenrollmentarizona.com",
    "https://georgiamedicareenrollment.com",
    "https://minnesotamedicareenrollment.com",
    "https://medicareenrollmentnevada.com",
    "https://coloradomedicareenrollment.com",
    "https://www.tennesseemedicarequotes.com",
    "https://texasmedicareenrollment.com",
    "https://medicareenrollmentutah.com",
    "https://medicareenrollmentflorida.com",
    "https://www.californiamedicareenrollment.com",
    "https://www.myecos360.com/darin-weidauer",
  ],
};

/** The licensed agent who signs the editorial pages (see `ArticleMeta`). */
const author = {
  "@type": "Person",
  "@id": SCHEMA_IDS.author,
  name: ORG.agent,
  jobTitle: "Licensed Insurance Agent",
  identifier: `NPN ${ORG.npn}`,
  url: `${SITE.url}/about`,
  worksFor: { "@id": SCHEMA_IDS.organization },
  knowsAbout: ["Medicare Supplement insurance", "Medicare enrollment", "Medigap rate filings"],
  sameAs: ["https://www.myecos360.com/darin-weidauer"],
};

const website = {
  "@type": "WebSite",
  "@id": SCHEMA_IDS.website,
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: "en-US",
  publisher: { "@id": SCHEMA_IDS.organization },
};

/** One graph, so pages can reference these nodes by @id instead of repeating them. */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organization, author, website],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          // Static, developer-authored JSON-LD; no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {ga && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

import Link from "next/link";
import { CONTENT_REVIEWED, ORG, SCHEMA_IDS, SITE } from "@/lib/site";
import { CURRENT_FIGURE_YEAR } from "@/lib/medicare-figures";
import { JsonLd } from "@/components/JsonLd";

function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Who stands behind an editorial page, and when it was last checked — shown on
 * the page and stated in Article schema from the same values.
 *
 * Search and answer engines weigh who wrote a Medicare page and whether it is
 * current; a reader does too. The review date is `CONTENT_REVIEWED`, moved by
 * hand after a review, never the build date.
 */
export function ArticleMeta({
  path,
  headline,
  description,
}: {
  path: string;
  headline: string;
  description: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE.url}${path}`,
    mainEntityOfPage: `${SITE.url}${path}`,
    inLanguage: "en-US",
    dateModified: CONTENT_REVIEWED,
    author: { "@id": SCHEMA_IDS.author },
    publisher: { "@id": SCHEMA_IDS.organization },
    isPartOf: { "@id": SCHEMA_IDS.website },
  };

  return (
    <>
      <p className="article-meta">
        By <Link href="/about">{ORG.agent}</Link>, licensed insurance agent (NPN {ORG.npn}).
        Reviewed <time dateTime={CONTENT_REVIEWED}>{longDate(CONTENT_REVIEWED)}</time> for{" "}
        {CURRENT_FIGURE_YEAR} Medicare rules.
      </p>
      <JsonLd data={jsonLd} />
    </>
  );
}

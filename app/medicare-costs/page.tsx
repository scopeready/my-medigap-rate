import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MedicareCosts } from "@/components/MedicareCosts";
import { Faq, type FaqItem } from "@/components/Faq";
import { CURRENT_FIGURES, PREVIOUS_FIGURES, dollars } from "@/lib/medicare-figures";
import { SITE } from "@/lib/site";

/**
 * The official Medicare amounts for the current year, on an evergreen URL.
 *
 * The URL carries no year so it keeps its links and rankings from one year to
 * the next; the title, headings and answers all take the year from
 * CURRENT_FIGURE_YEAR. Every dollar figure here comes from
 * lib/medicare-figures.ts — none is typed into this file.
 */

const F = CURRENT_FIGURES;
const P = PREVIOUS_FIGURES;
const TITLE = `${F.year} Medicare costs: Part B premium, deductibles and what Medigap covers`;
const DESCRIPTION = `The official ${F.year} Medicare amounts from CMS: the ${dollars(F.partBPremiumMonthly)} Part B premium, the ${dollars(F.partBDeductible)} Part B deductible and the ${dollars(F.partAHospitalDeductible)} Part A hospital deductible, against ${P?.year ?? "last year"}, and which Medigap plans cover each one.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/medicare-costs" },
  openGraph: {
    title: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    url: `${SITE.url}/medicare-costs`,
    type: "article",
  },
};

function was(n: number | undefined) {
  return n !== undefined && P ? ` (${dollars(n)} in ${P.year})` : "";
}

const FAQ: FaqItem[] = [
  {
    q: `What is the Medicare Part B premium in ${F.year}?`,
    a: `The standard Part B premium is ${dollars(F.partBPremiumMonthly)} a month in ${F.year}${was(P?.partBPremiumMonthly)}. People with higher incomes pay an income-related adjustment (IRMAA) on top, based on the tax return from two years earlier. A Medigap policy does not pay the Part B premium.`,
  },
  {
    q: `What is the Medicare Part B deductible in ${F.year}?`,
    a: `${dollars(F.partBDeductible)} for the year${was(P?.partBDeductible)}. Plan G and Plan N leave it with you; Plans C and F pay it but are closed to anyone first eligible for Medicare on or after 1 January 2020.`,
  },
  {
    q: `What is the Medicare Part A deductible in ${F.year}?`,
    a: `${dollars(F.partAHospitalDeductible)} per benefit period${was(P?.partAHospitalDeductible)}. A benefit period ends after 60 days in a row out of the hospital or skilled nursing facility, so it can be owed more than once a year. Every Medigap plan except Plan A covers all of it (Plans K, L and M cover part).`,
  },
  ...(F.highDeductibleMedigap
    ? [
        {
          q: `What is the High-Deductible Plan G deductible in ${F.year}?`,
          a: `${dollars(F.highDeductibleMedigap.amount)} for ${F.year}${was(P?.highDeductibleMedigap?.amount)}, set by CMS. It applies to High-Deductible Plan G and to High-Deductible Plan F for those eligible for it. The Part B deductible counts toward it.`,
        },
      ]
    : []),
  {
    q: "Does my Medigap premium go up when Medicare's amounts go up?",
    a: "Not directly. Medicare's premiums and deductibles are set by CMS; a Medigap premium is set by the insurance company and filed with your state. But higher Medicare cost-sharing means the plan pays more in claims, which feeds into the rate increases insurers file.",
  },
];

export default function Page() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    url: `${SITE.url}/medicare-costs`,
    datePublished: F.announced,
    dateModified: F.accessed,
    citation: F.sourceUrl,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };

  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: `${F.year} Medicare costs` }]} />
        <h1 style={{ marginTop: 0 }}>{F.year} Medicare costs</h1>
        <p className="lede" style={{ maxWidth: "64ch" }}>
          In {F.year} the standard Part B premium is {dollars(F.partBPremiumMonthly)} a month, the
          Part B deductible is {dollars(F.partBDeductible)}, and the Part A hospital deductible is{" "}
          {dollars(F.partAHospitalDeductible)} per benefit period. These are set by Medicare, not by
          any insurance company, and no Medigap policy changes them.
        </p>

        <div className="prose" style={{ marginTop: "2rem" }}>
          <h2>The official amounts, against {P?.year ?? "last year"}</h2>
          <MedicareCosts showHighDeductible />

          <h2>Which Medigap plans pay which amount</h2>
          <ul>
            <li>
              <strong>Part B premium:</strong> no Medigap plan pays it. You pay it whatever
              supplement you hold.
            </li>
            <li>
              <strong>Part B deductible:</strong> <Link href="/medigap-plans/plan-g">Plan G</Link>{" "}
              and <Link href="/medigap-plans/plan-n">Plan N</Link> leave it with you.{" "}
              <Link href="/medigap-plans/plan-f">Plan F</Link> and Plan C pay it, and are closed to
              people first eligible on or after 1 January 2020.
            </li>
            <li>
              <strong>Part A hospital deductible:</strong> covered in full by every plan except Plan
              A; Plans K, L and M cover part of it.
            </li>
            <li>
              <strong>High-Deductible Plan G:</strong> pays nothing until you have paid the
              high-deductible amount above.{" "}
              <Link href="/medigap-plans/high-deductible-plan-g">How it works</Link>.
            </li>
          </ul>
          <p>
            If your Medigap premium rose this year, that is a separate decision made by your
            insurer. <Link href="/why-did-my-medigap-premium-increase">Why Medigap premiums go up</Link>.
          </p>

          <h2>Common questions</h2>
        </div>
        <Faq items={FAQ} />
      </div>
    </section>
  );
}

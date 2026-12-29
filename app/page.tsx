import Link from "next/link";
import type { Metadata } from "next";
import { STATES } from "@/lib/states";
import { ROUTED_PLANS } from "@/lib/plans";
import { getCoverage } from "@/lib/rate-filings";
import { EvidenceNote } from "@/components/EvidenceNote";
import { GuideCta } from "@/components/GuideCta";
import { SITE } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { STATE_PHOTO_SIZE } from "@/lib/state-photos";

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  alternates: { canonical: "/" },
};

const featured = ["arizona", "nevada", "texas", "florida", "georgia", "tennessee", "california", "ohio"];

export default function HomePage() {
  const coverage = getCoverage();

  return (
    <>
      <section className="hero hero--photo">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Medicare Supplement rate research</p>
            <h1>What your Medigap policy actually costs — and what it did last year.</h1>
            <p className="hero__lede">
              The premium a carrier advertises at 65 is not the premium you pay at 75. We read the
              rate filings insurers submit to state regulators and publish what they show, plan by
              plan and state by state, with a link to the filing every time.
            </p>
            <div className="btn-row">
              <Link href="/medigap-rate-history" className="btn btn--primary">
                Find your state
              </Link>
              <Link href="/methodology" className="btn btn--ghost">
                How we verify a figure
              </Link>
            </div>
          </div>
          <div className="hero__media">
            <Photo id="homeHero" priority sizes="(min-width: 940px) 560px, 100vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap feature">
          <div className="feature__media">
            <Photo id="premiumNotice" />
          </div>
          <div className="feature__copy">
            <p className="eyebrow">If your renewal letter just arrived</p>
            <h2>Your premium went up. Was it your age, or your block?</h2>
            <p className="lede">
              Every Medigap increase comes from one of three causes, and only one of them is worth
              acting on. It is the one you cannot see on your bill.
            </p>
            <div className="btn-row">
              <Link href="/why-did-my-medigap-premium-increase" className="btn btn--primary">
                Why premiums rise
              </Link>
              <Link href="/rate-review" className="btn btn--ghost">
                Get a free rate review
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid--3">
            <div className="card">
              <h3>The filing, not the brochure</h3>
              <p>
                Every rate change a Medigap carrier makes has to be filed with the state that
                licensed it, and most of those filings are public. That paper trail is the only
                honest record of how a carrier has treated the people already on its books.
              </p>
            </div>
            <div className="card">
              <h3>Increases are a block, not a company</h3>
              <p>
                Carriers do not raise &ldquo;their rates&rdquo; — they raise rates on a specific
                block of policies in a specific state. Two people with the same logo on their card
                can see very different increases. We report at the block level.
              </p>
            </div>
            <div className="card">
              <h3>Nothing published without a citation</h3>
              <p>
                A number we have matched to its public filing links to that filing. A number we
                have not yet matched is labelled unverified, with the scenario it describes, and is
                never passed off as confirmed. Anything else is withheld, with the reason shown.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <h2 style={{ marginTop: 0 }}>Rate history by state</h2>
          <p className="lede" style={{ maxWidth: "62ch" }}>
            Pick a state to see the plans we track there, the carriers filing in that market, and
            what stage of verification each figure has reached.
          </p>
          <ul className="state-cards" style={{ marginTop: "1.6rem" }}>
            {STATES.filter((s) => featured.includes(s.slug)).map((s) => (
              <li key={s.slug}>
                <Link className="state-card" href={`/medigap-rate-history/${s.slug}`}>
                  <img
                    src={`/img/states/${s.slug}.webp`}
                    width={STATE_PHOTO_SIZE.width}
                    height={STATE_PHOTO_SIZE.height}
                    sizes="(min-width: 1080px) 250px, 50vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="state-card__label">
                    <span>{s.name}</span>
                    <span className="tile__abbr">{s.abbr}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "1.4rem" }}>
            <Link href="/medigap-rate-history">All 50 states and DC &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 style={{ marginTop: 0 }}>The plans we track state by state</h2>
          <div className="grid grid--pair" style={{ marginTop: "1.5rem" }}>
            {ROUTED_PLANS.map((p) => (
              <Link key={p.slug} className="card card--link" href={`/medigap-plans/${p.slug}`}>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="card__meta">
                  {p.openToNewlyEligible
                    ? "Open to people newly eligible for Medicare."
                    : "Closed to people first eligible on or after 1 January 2020."}
                </p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/medigap-plans">Every standardized plan, A through N &rarr;</Link>
          </p>
        </div>
      </section>

      <GuideCta
        band
        context="This site answers one narrow question: what your carrier filed, and what that did to the block your policy sits in. The book takes on everything else that lands between 62 and 75 — Medicare, Social Security, IRMAA, income, taxes and long-term care."
      />

      <section className="section section--tint">
        <div className="wrap wrap-narrow">
          <EvidenceNote title="Where this site stands today">
            <p>
              We are working through a verification backlog: every carrier, plan and state has to
              be matched to a public filing before its numbers are shown as filing-confirmed. Until
              then they are labelled unverified.{" "}
              {coverage.datasetPresent ? (
                <>
                  Of {coverage.totalRecords.toLocaleString()} records in the research database,{" "}
                  <strong>{coverage.publishedRecords.toLocaleString()}</strong> have cleared
                  verification and are published.
                </>
              ) : (
                <>
                  No verified figures have been published yet, so every premium and rate change on
                  this site currently reads as pending.
                </>
              )}{" "}
              The page structure, the plan explanations and the state rules below are accurate now
              and do not depend on that backlog.
            </p>
            <p>
              <Link href="/methodology">Read the full methodology and verification standard</Link>.
            </p>
          </EvidenceNote>
        </div>
      </section>
    </>
  );
}

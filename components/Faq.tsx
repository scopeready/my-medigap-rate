/**
 * A visible question-and-answer list with its FAQPage structured data.
 *
 * The two are rendered from the same array on purpose: search engines only
 * honour FAQ markup whose questions and answers appear on the page, and answer
 * engines quote the visible text. Keeping one source means they cannot drift.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items }: { items: readonly FaqItem[] }) {
  if (items.length === 0) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <dl className="faq">
        {items.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
      <script
        type="application/ld+json"
        // Static, developer-authored JSON-LD; no user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

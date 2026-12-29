/**
 * The standing explanation shown wherever figures are withheld. Written to be
 * read by a 66-year-old comparing plans, not by an analyst.
 */
export function EvidenceNote({
  title = "Why some figures here are unverified or missing",
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="evidence-note" role="note">
      <p className="evidence-note__title">
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 4.6v4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8" cy="11.4" r=".95" fill="currentColor" />
        </svg>
        {title}
      </p>
      {children ?? (
        <p>
          A premium or rate increase is shown as filing-confirmed only after we have found the
          carrier&rsquo;s filing in the state&rsquo;s public records and linked to it on the page.
          Until that check is done, a figure from our research data is labelled unverified, with
          the scenario it describes, and anything we cannot stand behind is left off with the
          reason shown. Neither is a quote.
        </p>
      )}
    </div>
  );
}

import {
  CURRENT_FIGURES,
  PREVIOUS_FIGURES,
  dollars,
  type MedicareYearFigures,
} from "@/lib/medicare-figures";

/**
 * The official Medicare amounts, with the year on the face of them.
 *
 * A Medigap page that will not state the Part B deductible is incomplete:
 * Plan G is defined as "everything except that deductible", so the plan cannot
 * be explained without the number. These are the only hard-coded dollar figures
 * on the site, they carry the CMS fact sheet they came from, and a build fails
 * once they fall behind the calendar year (`npm run check:figures`).
 *
 * Showing last year's figure beside this year's is deliberate. The reader's
 * lived experience is that Medicare costs keep rising, and confirming it with
 * the real numbers is more useful than a bare current figure.
 */

function change(now: number, before: number | undefined) {
  if (before === undefined || before === now) return null;
  const diff = now - before;
  const pct = (diff / before) * 100;
  return `${diff > 0 ? "up" : "down"} ${dollars(Math.abs(diff))} (${Math.abs(pct).toFixed(1)}%)`;
}

interface Row {
  label: string;
  now: number;
  before: number | undefined;
  note: string;
}

export function MedicareCosts({
  figures = CURRENT_FIGURES,
  previous = PREVIOUS_FIGURES,
  showHighDeductible = false,
}: {
  figures?: MedicareYearFigures;
  previous?: MedicareYearFigures;
  /** Add the High-Deductible Plan F/G deductible row (the high-deductible plan pages). */
  showHighDeductible?: boolean;
}) {
  const rows: Row[] = [
    {
      label: "Part B standard monthly premium",
      now: figures.partBPremiumMonthly,
      before: previous?.partBPremiumMonthly,
      note: "What most people pay for Part B. Higher earners pay more (IRMAA), based on the income on your tax return from two years earlier.",
    },
    {
      label: "Part B annual deductible",
      now: figures.partBDeductible,
      before: previous?.partBDeductible,
      note: "The figure that separates Plan G from Plan F: Plan G covers everything Plan F does except this.",
    },
    {
      label: "Part A hospital deductible",
      now: figures.partAHospitalDeductible,
      before: previous?.partAHospitalDeductible,
      note: "Per benefit period, not per year — you can owe it more than once in a calendar year. Every Medigap plan except Plan A covers at least part of it.",
    },
  ];

  if (figures.partAHospitalCoinsuranceDay61to90 !== undefined) {
    rows.push({
      label: "Part A hospital coinsurance, days 61–90",
      now: figures.partAHospitalCoinsuranceDay61to90,
      before: previous?.partAHospitalCoinsuranceDay61to90,
      note: "Per day, for a long hospital stay in one benefit period. Every Medigap plan covers it.",
    });
  }
  if (figures.snfCoinsuranceDay21to100 !== undefined) {
    rows.push({
      label: "Skilled nursing facility coinsurance, days 21–100",
      now: figures.snfCoinsuranceDay21to100,
      before: previous?.snfCoinsuranceDay21to100,
      note: "Per day. Plans A and B leave it with you; Plans K and L pay part of it; the others cover it.",
    });
  }
  const hd = figures.highDeductibleMedigap;
  if (showHighDeductible && hd) {
    rows.push({
      label: "High-Deductible Plan F and G annual deductible",
      now: hd.amount,
      before: previous?.highDeductibleMedigap?.amount,
      note: "Set by CMS each year. You pay this much in Medicare-covered costs, the Part B deductible included, before the plan pays.",
    });
  }

  return (
    <div className="medicare-costs">
      <div className="table-scroll">
        <table className="data">
          <caption className="medicare-costs__caption">
            Official Medicare amounts for {figures.year}
            {previous ? `, against ${previous.year}` : ""}
          </caption>
          <thead>
            <tr>
              <th scope="col">What it is</th>
              <th scope="col">{figures.year}</th>
              {previous && <th scope="col">{previous.year}</th>}
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">
                  {r.label}
                  <span className="medicare-costs__note">{r.note}</span>
                </th>
                <td className="medicare-costs__now">{dollars(r.now)}</td>
                {previous && <td>{r.before === undefined ? "—" : dollars(r.before)}</td>}
                <td>{change(r.now, r.before) ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="citation">
        {figures.year} amounts announced by CMS on {figures.announced}, read {figures.accessed}:{" "}
        <a href={figures.sourceUrl} rel="noopener noreferrer" target="_blank">
          {figures.sourceTitle}
        </a>
        {showHighDeductible && hd && (
          <>
            ; high-deductible amount:{" "}
            <a href={hd.sourceUrl} rel="noopener noreferrer" target="_blank">
              {hd.sourceTitle}
            </a>
          </>
        )}
        . These change every year and are set by Medicare, not by any insurance company — no
        Medigap policy alters them. Confirm the current amount at{" "}
        <a href="https://www.medicare.gov/basics/costs/medicare-costs" rel="noopener noreferrer" target="_blank">
          Medicare.gov
        </a>{" "}
        before relying on it.
      </p>
    </div>
  );
}

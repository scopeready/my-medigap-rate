import Link from "next/link";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

export interface Crumb {
  href?: string;
  label: string;
}

/**
 * Visible breadcrumbs plus the matching BreadcrumbList schema, emitted from the
 * same items so the two cannot drift. The current page carries no href and so
 * no `item`, which schema.org allows for the last position.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE.url}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((c) => (
          <li key={c.label}>
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  );
}

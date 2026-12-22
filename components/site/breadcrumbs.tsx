import { absoluteUrl } from "@/config/site";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  if (!items || items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => {
      const el: any = {
        "@type": "ListItem",
        position: i + 1,
        name: it.label,
      };
      if (it.href) el.item = absoluteUrl(it.href);
      return el;
    }),
  };

  return (
    <>
      <nav aria-label="Fil d’Ariane" className={className}>
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
                {isLast || !item.href ? (
                  <span aria-current="page" className="font-medium text-foreground/80">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:underline text-primary">
                    {item.label}
                  </Link>
                )}
                {!isLast ? <span aria-hidden>›</span> : null}
              </li>
            );
          })}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { localBusinessGuide as guide } from "@/config/blog-guides";
import { absoluteUrl, BRAND_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: {
    type: "article",
    title: guide.title,
    description: guide.description,
    url: absoluteUrl(guide.path),
    locale: "fr_FR",
  },
};

function GuideText({ parts }: { parts: ReadonlyArray<string | { readonly label: string; readonly href: string }> }) {
  return (
    <p className="mt-3 leading-relaxed text-foreground/80">
      {parts.map((part) => {
        if (typeof part === "string") return part;
        const className = "text-primary underline underline-offset-4";
        return part.href.startsWith("/") ? (
          <Link key={part.href} className={className} href={part.href}>{part.label}</Link>
        ) : (
          <a key={part.href} className={className} href={part.href}>{part.label}</a>
        );
      })}
    </p>
  );
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: absoluteUrl(guide.path),
    inLanguage: "fr",
    author: { "@type": "Organization", name: BRAND_NAME, url: absoluteUrl("/") },
  };

  return (
    <article lang="fr" className="mx-auto w-full max-w-3xl px-6 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Blog", href: "/blog" }, { label: guide.title }]} />
      <header className="mt-5">
        <p className="text-sm text-muted-foreground">Guide pratique</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight md:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-foreground/80">{guide.intro}</p>
      </header>
      {guide.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="mt-8">
          <h2 id={section.id} className="font-heading text-2xl font-semibold">{section.title}</h2>
          {section.paragraphs.map((parts) => <GuideText key={JSON.stringify(parts)} parts={parts} />)}
        </section>
      ))}
      <aside className="mt-8 rounded-[28px] border bg-card px-6 pb-5 pt-2" aria-label="Mise à jour de votre site">
        <GuideText parts={guide.closing} />
      </aside>
      <Link href="/blog" className="mt-6 inline-block text-primary underline">Retour au blog</Link>
    </article>
  );
}

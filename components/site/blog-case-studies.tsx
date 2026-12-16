import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { blogPath, caseKeys, casePath, getCase, type CaseKey, type CaseLanguage, type CaseCopy } from "@/config/blog-cases";
import { charlotteCase, charlotteCasePath } from "@/config/blog-charlotte";
import { localBusinessGuide } from "@/config/blog-guides";
import { absoluteUrl } from "@/config/site";

const text = {
  fr: {
    home: "Accueil", homeHref: "/", servicesHref: "/services", projectsHref: "/projets",
    heading: "Sites réalisés et conseils web",
    intro: "Trois projets : faciliter une demande de devis, aider les clients d’un torréfacteur à choisir leur café et mettre en valeur le travail d’une graphiste.",
    cases: "Études de cas", projects: "Voir toutes les réalisations",
    archive: "Archives du blog", archiveCopy: "Les anciens articles restent accessibles. Certains chiffres ou repères de prix datent de leur publication.",
    services: "Découvrir les services", back: "Revenir aux études de cas", next: "Lire l’autre étude de cas",
  },
  en: {
    home: "Home", homeHref: "/en", servicesHref: "/en/services", projectsHref: "/en/projects",
    heading: "Web projects and practical advice",
    intro: "Two projects, two needs: making quote requests clearer for a film logistics company and helping a coffee roaster’s customers choose their coffee.",
    cases: "Case studies", projects: "See all projects",
    archive: "Blog archives", archiveCopy: "Older articles remain available. Some figures and prices reflect their original publication dates.",
    services: "Explore web services", back: "Back to case studies", next: "Read the other case study",
  },
} as const;

export function blogMetadata(language: CaseLanguage) {
  const ui = text[language];
  return {
    title: ui.heading,
    description: ui.intro,
    alternates: {
      canonical: blogPath(language),
      languages: { "fr-FR": blogPath("fr"), "en-US": blogPath("en") },
    },
  };
}

export function caseMetadata(key: CaseKey, language: CaseLanguage) {
  const article = getCase(key, language);
  const url = casePath(key, language);
  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: url,
      languages: { "fr-FR": casePath(key, "fr"), "en-US": casePath(key, "en") },
    },
    openGraph: { type: "article" as const, title: article.title, description: article.description, url: absoluteUrl(url) },
  };
}

export function BlogCaseStudies({ language }: { language: CaseLanguage }) {
  const ui = text[language];
  const cards = caseKeys.map(key => ({ article: getCase(key, language), path: casePath(key, language) }));
  if (language === "fr") cards.push({ article: charlotteCase, path: charlotteCasePath });
  return (
    <section className="relative mx-auto w-full max-w-5xl px-6 py-10 md:py-16">
      <div aria-hidden className="hero-gradient-animated absolute inset-0 -z-10" />
      <Breadcrumbs items={[{ label: ui.home, href: ui.homeHref }, { label: "Blog" }]} />
      <header className="mb-9 mt-4 max-w-3xl">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">{ui.heading}</h1>
        <p className="mt-4 text-foreground/80">{ui.intro}</p>
      </header>
      <section aria-labelledby="case-studies">
        <h2 id="case-studies" className="mb-4 font-heading text-2xl font-semibold">{ui.cases}</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {cards.map(({ article, path }) => (
              <li key={path} className="card-elevated rounded-[28px] border bg-card p-6">
                <p className="text-sm text-muted-foreground">{article.type}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold">
                  <Link prefetch={path === charlotteCasePath ? false : undefined} href={path} className="text-primary underline underline-offset-4">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-foreground/80">{article.description}</p>
              </li>
          ))}
        </ul>
        <Link className="mt-5 inline-block text-primary underline" href={ui.projectsHref}>{ui.projects}</Link>
      </section>
      {language === "fr" && (
        <section className="mt-10 border-t pt-6" aria-labelledby="practical-guides">
          <h2 id="practical-guides" className="font-heading text-xl font-semibold">Conseils pratiques</h2>
          <div className="mt-4 rounded-[28px] border bg-card p-6">
            <h3 className="font-heading text-xl font-semibold">
              <Link className="text-primary underline underline-offset-4" href={localBusinessGuide.path} prefetch={false}>
                {localBusinessGuide.title}
              </Link>
            </h3>
            <p className="mt-3 text-foreground/80">{localBusinessGuide.description}</p>
          </div>
        </section>
      )}
      {language === "fr" && (
        <section className="mt-10 border-t pt-6" aria-labelledby="older-posts">
          <h2 id="older-posts" className="font-heading text-xl font-semibold">{ui.archive}</h2>
          <p className="mt-2 text-sm text-foreground/80">{ui.archiveCopy}</p>
          <Link className="mt-2 inline-block text-primary underline" href={`${blogPath(language)}/archives`}>{ui.archive}</Link>
        </section>
      )}
    </section>
  );
}

export function BlogCaseArticle({ caseKey, language }: { caseKey: CaseKey; language: CaseLanguage }) {
  const ui = text[language];
  const other = caseKey === "bms" ? "cafe" : "bms";
  return (
    <CaseArticleLayout article={getCase(caseKey, language)} language={language} path={casePath(caseKey, language)}
      related={<Link href={casePath(other, language)} className="text-primary underline">{ui.next} : {getCase(other, language).title}</Link>}
    />
  );
}

export function CaseArticleLayout({ article, language, path, related, afterFirstSection }: {
  article: CaseCopy;
  language: CaseLanguage;
  path: string;
  related?: ReactNode;
  afterFirstSection?: ReactNode;
}) {
  const ui = text[language];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: language,
    author: { "@type": "Organization", name: "Smarter Logic Web", url: absoluteUrl("/") },
  };

  return (
    <article lang={language} className="mx-auto w-full max-w-3xl px-6 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Breadcrumbs items={[{ label: ui.home, href: ui.homeHref }, { label: "Blog", href: blogPath(language) }, { label: article.title }]} />
      <header className="mt-5">
        <p className="text-sm text-muted-foreground">{article.type}</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight md:text-5xl">{article.title}</h1>
        <p className="mt-4 text-lg text-foreground/80">{article.intro}</p>
        <Button asChild variant="outline" className="mt-5 h-auto min-h-10 whitespace-normal text-left">
          <a href={article.website.href}>{article.website.label}</a>
        </Button>
      </header>
      {article.sections.map(({ title, paragraphs }, index) => (
        <section key={title} aria-labelledby={`case-section-${index}`} className="mt-8">
          <h2 id={`case-section-${index}`} className="font-heading text-2xl font-semibold">{title}</h2>
          {paragraphs.map(p => <p key={p} className="mt-3 leading-relaxed text-foreground/80">{p}</p>)}
          {index === 0 && afterFirstSection}
        </section>
      ))}
      {article.examples.length > 0 && (
        <section className="mt-8 rounded-[28px] border bg-card p-6" aria-labelledby="case-live">
        <h2 id="case-live" className="font-heading text-xl font-semibold">{language === "en" ? "Explore the live project" : "Le parcours sur le site"}</h2>
        <ul className="mt-3 space-y-3">
          {article.examples.map(({ href, label }) => (
            <li key={href}><a className="text-primary underline" href={href}>{label}</a></li>
          ))}
        </ul>
        </section>
      )}
      <div className="mt-6 flex flex-col gap-3">
        <Link href={ui.servicesHref} className="text-primary underline">{ui.services}</Link>
        {related}
        <Link href={blogPath(language)} className="text-primary underline">{ui.back}</Link>
      </div>
    </article>
  );
}

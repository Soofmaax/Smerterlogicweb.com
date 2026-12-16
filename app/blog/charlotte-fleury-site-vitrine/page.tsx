import type { Metadata } from "next";
import Image from "next/image";
import { CaseArticleLayout } from "@/components/site/blog-case-studies";
import { charlotteCase, charlotteCasePath, charlotteFigure } from "@/config/blog-charlotte";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: charlotteCase.title,
  description: charlotteCase.description,
  alternates: { canonical: charlotteCasePath },
  openGraph: {
    type: "article",
    title: charlotteCase.title,
    description: charlotteCase.description,
    url: absoluteUrl(charlotteCasePath),
    locale: "fr_FR",
  },
};

export default function Page() {
  return (
    <CaseArticleLayout
      article={charlotteCase}
      language="fr"
      path={charlotteCasePath}
      afterFirstSection={
        <figure className="mt-8 rounded-[28px] border bg-card p-5 sm:p-6">
          <h3 className="font-heading text-xl font-semibold">{charlotteFigure.title}</h3>
          <Image
            src={charlotteFigure.src}
            alt={charlotteFigure.alt}
            width={charlotteFigure.width}
            height={charlotteFigure.height}
            unoptimized
            loading="lazy"
            className="mx-auto mt-4 h-auto max-w-full rounded-xl border"
          />
          <figcaption className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
            {charlotteFigure.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <p className="text-muted-foreground">{charlotteFigure.caption}</p>
          </figcaption>
        </figure>
      }
    />
  );
}

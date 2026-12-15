"use client";

import * as React from "react";
import { Reveal } from "@/components/site/reveal";

type Cell = { type: "text"; value: string } | { type: "check"; value: boolean };

const headers = ["Caractéristiques", "Essentiel", "Professionnel", "Premium"];

const rows: { label: string; cells: Cell[] }[] = [
  {
    label: "Facturation",
    cells: [
      { type: "text", value: "Sur devis" },
      { type: "text", value: "Sur devis" },
      { type: "text", value: "Sur devis" },
    ],
  },
  {
    label: "Nombre de pages",
    cells: [
      { type: "text", value: "3–5" },
      { type: "text", value: "5–8" },
      { type: "text", value: "10–15 ou multilingue" },
    ],
  },
  {
    label: "Design",
    cells: [
      { type: "text", value: "Template personnalisé" },
      { type: "text", value: "100% sur‑mesure" },
      { type: "text", value: "Premium + animations" },
    ],
  },
  {
    label: "Rédaction",
    cells: [
      { type: "text", value: "Guidée (vous rédigez)" },
      { type: "text", value: "✅ Complète incluse" },
      { type: "text", value: "✅ Longue format + blog" },
    ],
  },
  {
    label: "SEO",
    cells: [
      { type: "text", value: "Technique de base" },
      { type: "text", value: "✅ Avancé" },
      { type: "text", value: "✅ Stratégie complète 6 mois" },
    ],
  },
  {
    label: "Intégrations",
    cells: [
      { type: "text", value: "Basiques" },
      { type: "text", value: "Analytics + Calendly" },
      { type: "text", value: "CRM + API avancées" },
    ],
  },
  {
    label: "Livraison",
    cells: [
      { type: "text", value: "Clé en main" },
      { type: "text", value: "Clé en main + tuto vidéo" },
      { type: "text", value: "Présentation 30 min" },
    ],
  },
  {
    label: "Support inclus",
    cells: [
      { type: "text", value: "1 mois" },
      { type: "text", value: "3 mois prioritaire" },
      { type: "text", value: "6 mois + téléphone" },
    ],
  },
  {
    label: "Formule Évolution",
    cells: [
      { type: "text", value: "Option sur devis" },
      { type: "text", value: "Option sur devis" },
      { type: "text", value: "✅ incluse plusieurs mois" },
    ],
  },
  {
    label: "Délai livraison",
    cells: [
      { type: "text", value: "Selon le projet" },
      { type: "text", value: "Selon le projet" },
      { type: "text", value: "Selon le projet" },
    ],
  },
  {
    label: "Maintenance technique",
    cells: [
      { type: "text", value: "❌ Non nécessaire" },
      { type: "text", value: "❌ Non nécessaire" },
      { type: "text", value: "❌ Non nécessaire" },
    ],
  },
];

export function ServicesCompare() {
  const [hoverCol, setHoverCol] = React.useState<number | null>(null);
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="mb-6 text-center">
        <h2 className="font-heading text-3xl font-semibold md:text-4xl">Comparatif des formules</h2>
        <p className="mt-2 text-foreground/70">Un aperçu rapide pour vous aider à choisir.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full border-separate border-spacing-0 rounded-2xl border bg-card">
          <thead>
            <tr>
              {headers.map((h, idx) => (
                <th
                  key={h}
                  className={`sticky top-0 z-[1] bg-card px-4 py-3 text-left text-sm font-semibold first:rounded-tl-2xl last:rounded-tr-2xl ${
                    idx === 0 ? "w-56" : "w-44"
                  } ${hoverCol === idx ? "bg-primary/5" : ""}`}
                  onMouseEnter={() => setHoverCol(idx)}
                  onMouseLeave={() => setHoverCol(null)}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <Reveal as="tr" key={r.label} className="row-check reveal-fade-up">
                <td className="border-t px-4 py-3 text-sm text-foreground/80">{r.label}</td>
                {r.cells.map((c, ci) => (
                  <td
                    key={`${r.label}-${ci}`}
                    className={`border-t px-4 py-3 text-center text-sm ${hoverCol === ci + 1 ? "bg-primary/5" : ""}`}
                    onMouseEnter={() => setHoverCol(ci + 1)}
                    onMouseLeave={() => setHoverCol(null)}
                  >
                    {c.type === "text" ? (
                      <span className="text-foreground/80">{c.value}</span>
                    ) : c.value ? (
                      <span className="check-appear inline-block text-green-600">✓</span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                ))}
              </Reveal>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Les délais sont indicatifs et peuvent varier selon la complexité.</p>
    </section>
  );
}
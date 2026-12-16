import type { CaseCopy } from "@/config/blog-cases";

export const charlotteCase = {
  "slug": "charlotte-fleury-site-vitrine",
  "name": "Charlotte Fleury",
  "type": "Site vitrine · Graphisme et bien-être",
  "title": "Du portfolio au premier échange : le site vitrine de Charlotte Fleury",
  "intro": "Charlotte Fleury crée des identités visuelles et des supports print et web pour les professionnels du bien-être. Sur son site vitrine, le travail d’une graphiste doit pouvoir se juger rapidement : est-ce que son style me correspond, est-ce qu’elle propose ce dont j’ai besoin, et comment est-ce qu’on en parle ?",
  "description": "Un site vitrine pour Charlotte Fleury, graphiste spécialisée dans le bien-être : découvrir son portfolio ou aller directement au contact.",
  "sections": [
    {
      "title": "Laisser le visiteur choisir par où commencer",
      "paragraphs": [
        "L’accueil propose deux entrées dès le premier écran : « Voir le portfolio » et « Réserver un appel découverte ». Une personne qui découvre Charlotte peut regarder son travail avant de se présenter. Celle qui arrive sur recommandation peut aller directement au contact. Il n’y a pas besoin d’imposer le même parcours aux deux."
      ]
    },
    {
      "title": "Donner un contexte aux visuels",
      "paragraphs": [
        "Dans le portfolio, chaque exemple précise le type de travail présenté. Une identité visuelle accompagnée d’un flyer ne raconte pas la même chose qu’une newsletter ou une maquette de site. Les intitulés aident le visiteur à repérer un exemple proche de son besoin, même s’il ne connaît pas les termes du métier."
      ]
    },
    {
      "title": "Rendre le premier message plus simple",
      "paragraphs": [
        "Dans la section Contact, Charlotte précise ce qu’elle attend pour un appel découverte : quelques mots sur le projet et les disponibilités de la personne. Le visiteur sait quoi écrire et conserve la possibilité de simplement regarder les réalisations."
      ]
    },
    {
      "title": "Qui a fait quoi",
      "paragraphs": [
        "Les créations du portfolio sont celles de Charlotte Fleury. Smarter Logic Web a réalisé le site vitrine, l’a mis en ligne sur son domaine et a posé les bases du référencement : titres de pages, structure et plan du site."
      ]
    }
  ],
  "website": {
    "href": "https://charlottegraphiste.com/",
    "label": "Voir le site de Charlotte Fleury"
  },
  "examples": []
} satisfies CaseCopy & { name: string };

export const charlotteCasePath = `/blog/${charlotteCase.slug}`;

export const charlotteFigure = {
  "src": "/images/realisations/charlotte-fleury-accueil-mobile.jpg",
  "title": "Sur mobile : deux choix dès l’accueil",
  "width": 298,
  "height": 498,
  "alt": "Accueil mobile du site de Charlotte Fleury avec les deux boutons Réserver un appel découverte et Voir le portfolio.",
  "caption": "Capture de charlottegraphiste.com, affichage mobile simulé à 412 px de large, 16 décembre 2026.",
  "paragraphs": [
    "« Réserver un appel découverte » mène au formulaire de contact. C’est le raccourci pour une personne qui sait déjà ce qu’elle cherche.",
    "« Voir le portfolio » permet de découvrir les créations avant de prendre contact."
  ]
};

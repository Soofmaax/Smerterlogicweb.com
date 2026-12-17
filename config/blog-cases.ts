export type CaseLanguage = "fr" | "en";
export type CaseKey = "bms" | "cafe";

type CaseLink = { href: string; label: string };

export type CaseCopy = {
  slug: string;
  type: string;
  title: string;
  description: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  website: CaseLink;
  examples: CaseLink[];
};

const copy: Record<CaseKey, Record<CaseLanguage, CaseCopy>> = {
  bms: {
    fr: {
      slug: "bms-ventousage-site-vitrine",
      type: "Site vitrine · Logistique de tournage",
      title: "BMS Ventousage : un site vitrine pour les équipes de tournage",
      description: "Comment nous avons structuré les prestations de BMS Ventousage et simplifié l’accès à la demande de devis.",
      intro: "Une régie qui prépare un tournage ne vient pas lire une plaquette. Elle veut savoir si l’équipe couvre son besoin et comment joindre la bonne personne. Pour BMS Ventousage, le site a été construit autour de ces deux questions.",
      sections: [
        { title: "Expliquer le métier sans perdre le lecteur", paragraphs: [
          "Le ventousage n’est pas le seul service proposé. La page d’accueil distingue le stationnement et les autorisations, la sécurité, la régie et le transport. Chaque prestation a sa propre page. Une régie peut se rendre directement à la rubrique qui l’intéresse, sans devoir comprendre toute l’offre.",
        ] },
        { title: "Donner assez de contexte pour demander un devis", paragraphs: [
          "Une demande de tournage se prépare avec des dates, un lieu et des contraintes. Le site indique ces informations avant d’inviter le visiteur à écrire. Deux accès sont visibles : l’e-mail pour transmettre les détails, et WhatsApp pour un premier échange rapide.",
          "Des pages locales donnent aussi un point d’entrée quand la recherche commence par une ville, par exemple pour comprendre le ventousage à Paris. Elles complètent les pages de services : elles ne remplacent pas les informations dont une régie a besoin pour décrire son projet.",
        ] },
        { title: "Ce qu’on peut reprendre sur un autre site de services", paragraphs: [
          "Présentez un service par page quand le client ne pose pas les mêmes questions pour chaque prestation. Puis, près du bouton de contact, dites ce qu’il doit vous envoyer. C’est souvent plus utile qu’un formulaire plus long ou qu’un bouton générique seul.",
        ] },
      ],
      website: { href: "https://bmsventouse.fr/", label: "Voir le site de BMS Ventousage" },
      examples: [
        { href: "https://bmsventouse.fr/services/", label: "Découvrir les prestations" },
        { href: "https://bmsventouse.fr/contact/", label: "Voir comment demander un devis" },
      ],
    },
    en: {
      slug: "bms-ventousage-service-website",
      type: "Service website · Film logistics",
      title: "BMS Ventousage: a website built for film production teams",
      description: "How we made BMS Ventousage’s services easier to understand and gave production teams a direct way to request a quote.",
      intro: "A production coordinator is not looking for a brochure. They need to know whether the crew can cover the job and whom to contact. Those were the two questions we built the BMS Ventousage website around.",
      sections: [
        { title: "One purpose for each service page", paragraphs: [
          "The homepage separates parking and permits, security, on-set logistics and transport. Each service has a dedicated page, so production teams can find the details they need without navigating the entire offer.",
        ] },
        { title: "Make the first request easier to write", paragraphs: [
          "The site tells visitors what to send: shoot dates, location and site constraints. Email works for a detailed brief, while WhatsApp gives the team a way to start a quicker conversation.",
          "Location pages offer another entry point when a search starts with a city, without replacing the service pages or the quote information.",
        ] },
        { title: "What another service business can use", paragraphs: [
          "Separate services when buyers need different answers. Then, next to your contact button, tell them what will help you respond. Clear instructions can be more useful than another form field.",
        ] },
      ],
      website: { href: "https://bmsventouse.fr/", label: "Visit the BMS Ventousage website" },
      examples: [
        { href: "https://bmsventouse.fr/services/", label: "Browse the services (in French)" },
        { href: "https://bmsventouse.fr/contact/", label: "See how to request a quote (in French)" },
      ],
    },
  },
  cafe: {
    fr: {
      slug: "cafe-de-papa-boutique-woocommerce",
      type: "Boutique WooCommerce · Torréfaction",
      title: "Café de Papà : rendre un catalogue de cafés plus facile à parcourir",
      description: "Une boutique WooCommerce qui aide à choisir un café, comprendre les moutures et retrouver les informations des boutiques.",
      intro: "Café de Papà a des boutiques physiques et un catalogue en ligne. Sur le web, le défi est le même qu’au comptoir : aider quelqu’un à choisir son café sans supposer qu’il connaît déjà les origines ou les moutures.",
      sections: [
        { title: "Aider à choisir avant de parler de paiement", paragraphs: [
          "La rubrique Cafés réunit les références en grains ou moulues et les distingue des capsules. Sous le nom de chaque café, une ligne décrit ses arômes. Sur mobile, on peut comparer le chocolat noir et le caramel du café du Pérou aux fruits rouges et au praliné du café de Colombie avant d’ouvrir une fiche. L’aide sur la mouture répond à une autre question très concrète : quel choix faire avec la cafetière que j’ai chez moi ?",
        ] },
        { title: "Garder les boutiques et l’origine visibles", paragraphs: [
          "Le café du Pérou permet de raconter l’origine du produit et de donner un contexte à la fiche, au-delà du prix et du format. Les pages des boutiques donnent un autre point d’entrée pour les clients qui préfèrent voir les produits ou demander conseil en personne.",
          "Les informations de retrait et de boutiques ont une place dédiée. Un visiteur n’a pas à déduire d’une simple adresse où il peut se rendre ni à chercher ces informations au milieu d’un long catalogue.",
        ] },
        { title: "Ce qu’un commerce peut appliquer à son catalogue", paragraphs: [
          "Mettez en premier les informations qui aident à choisir : le format, la compatibilité ou le mode de préparation selon le produit. Donnez ensuite un chemin clair vers la fiche et les informations pratiques. Le catalogue peut ainsi répondre aux questions de base avant même qu’un client vous écrive.",
        ] },
      ],
      website: { href: "https://lacampina.fr/", label: "Voir la boutique Café de Papà" },
      examples: [
        { href: "https://lacampina.fr/cafes/", label: "Parcourir le catalogue de cafés" },
        { href: "https://lacampina.fr/produit/cafe-du-perou/", label: "Voir les moutures du café du Pérou" },
      ],
    },
    en: {
      slug: "cafe-de-papa-woocommerce-store",
      type: "WooCommerce shop · Coffee roasting",
      title: "Café de Papà: a coffee catalogue that’s easier to browse",
      description: "A WooCommerce shop that helps visitors choose a coffee, understand grind options and find information about the physical shops.",
      intro: "Café de Papà has physical stores and an online catalogue. Both have the same challenge: help someone choose coffee without assuming they already know the origins or grind options.",
      sections: [
        { title: "Help customers choose before checkout", paragraphs: [
          "The coffee category brings whole-bean and ground options together while keeping capsules separate. A line beneath each coffee’s name describes its tasting notes. On mobile, shoppers can compare the Peruvian coffee’s dark chocolate and caramel notes with the Colombian coffee’s red fruit and praline notes before opening a product page. Grind guidance answers a practical question: which option suits the brewer I have at home?",
        ] },
        { title: "Keep origin and shop information easy to find", paragraphs: [
          "The Peruvian coffee offers a way to explain where the product comes from, beyond its price and bag size. Dedicated shop pages help visitors who prefer to see the products or ask for advice in person.",
          "Pickup and shop information have their own place, rather than being buried in catalogue copy.",
        ] },
        { title: "What another shop can use", paragraphs: [
          "Lead with what helps customers choose: size, compatibility or preparation, depending on the product. Then link clearly to product and practical information, so the catalogue answers the basic questions before a customer needs to write.",
        ] },
      ],
      website: { href: "https://lacampina.fr/", label: "Visit the Café de Papà shop" },
      examples: [
        { href: "https://lacampina.fr/cafes/", label: "Browse the coffee catalogue (in French)" },
        { href: "https://lacampina.fr/produit/cafe-du-perou/", label: "See the Peru coffee grind options (in French)" },
      ],
    },
  },
};

export const caseKeys = ["bms", "cafe"] as const;

export function getCase(key: CaseKey, language: CaseLanguage) {
  return copy[key][language];
}

export function blogPath(language: CaseLanguage) {
  return language === "en" ? "/en/blog" : "/blog";
}

export function casePath(key: CaseKey, language: CaseLanguage) {
  return `${blogPath(language)}/${getCase(key, language).slug}`;
}

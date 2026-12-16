export const faqForCity = (cityName: string, firstSector: string | undefined) => {
  const items = [
    {
      q: `Quel est le coût d'un site vitrine à ${cityName} ?`,
      a: `Pour un site vitrine statique, le budget dépend surtout du nombre de pages, de la quantité de contenu et des fonctionnalités (formulaire, galeries, prise de rendez-vous). Tous les projets sont désormais chiffrés uniquement sur devis détaillé après un premier échange, sans grille publique.`,
    },
    {
      q: `Combien de temps pour créer un site professionnel à ${cityName} ?`,
      a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
    },
    {
      q: `Votre approche convient‑elle aux secteurs ${firstSector ? firstSector.toLowerCase() : "locaux"} ?`,
      a: `Oui. Nous construisons des sites vitrines statiques pensés pour les artisans, TPE et PME locales, en adaptant le contenu et la structure aux spécificités de votre secteur (${firstSector ? firstSector.toLowerCase() : "activité locale"}). Objectif: performance (Core Web Vitals), clarté, conversion.`,
    },
    {
      q: `Pouvez‑vous intervenir autour de ${cityName} ?`,
      a: `Oui, nous intervenons sur ${cityName} et ses villes satellites proches. Les rendez‑vous se font en visio ou par téléphone, ce qui permet d'accompagner sereinement des artisans et TPE de toute la région.`,
    },
  ];

  if (cityName === "Niort") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients situés à Niort ?",
        a: "Non. Je travaille avec des artisans, indépendants et petites structures partout en France. Mais je connais bien les enjeux des villes comme Niort : marché local, bouche-à-oreille, besoin d’être trouvé sur quelques requêtes clés comme votre métier + Niort, sans exploser le budget.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Niort ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      },
      {
        q: "Puis-je modifier moi-même mon site après la mise en ligne ?",
        a: "Oui. Même si le site est statique, je peux vous proposer une manière simple de mettre à jour certains contenus (textes clés, tarifs, FAQ) sans toucher au code. Et si vous préférez déléguer, je peux aussi m’en charger ponctuellement.",
      }
    );
  }

  if (cityName === "Brive-la-Gaillarde") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients basés à Brive-la-Gaillarde ?",
        a: "Non. Je travaille avec des artisans, indépendants et petites structures partout en France. Brive-la-Gaillarde et la Corrèze restent cependant un focus : entreprises le long de l’A20, agroalimentaire, logistique, tourisme vert…",
      },
      {
        q: "Intervenez-vous aussi en dehors de Brive (Corrèze, Dordogne) ?",
        a: "Oui. Je peux vous accompagner si vous êtes basé à Brive-la-Gaillarde, Tulle, Ussel ou dans les environs, ainsi que sur certaines communes de Dordogne. Les échanges se font principalement en visio ou par téléphone.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Brive-la-Gaillarde ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      }
    );
  }

  if (cityName === "Cholet") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des entreprises de Cholet ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Cholet, mais aussi dans les communes du bassin choletais comme Maulévrier ou Mortagne-sur-Sèvre. Les échanges se font en visio ou par téléphone, ce qui reste très simple à organiser.",
      },
      {
        q: "Votre approche convient-elle aux secteurs textile, mode et industrie à Cholet ?",
        a: "Oui. Les sites vitrines statiques sont particulièrement adaptés aux entreprises du textile, de la mode, de la mécanique ou de l’agroalimentaire : pages claires, visuels mis en avant, temps de chargement rapides et structure pensée pour le référencement local.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Cholet ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      }
    );
  }

  if (cityName === "Vannes") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des entreprises de Vannes ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Vannes, mais aussi autour du Golfe du Morbihan (Auray, Sarzeau, etc.). Les échanges se font en visio ou par téléphone, ce qui laisse de la flexibilité même en pleine saison.",
      },
      {
        q: "Votre approche convient-elle aux activités nautiques et touristiques à Vannes ?",
        a: "Oui. Les sites vitrines statiques conviennent très bien aux activités de nautisme, de tourisme, d’hôtellerie ou d’agroalimentaire : pages claires, visuels mis en avant, temps de chargement rapides sur mobile et structure pensée pour le référencement local.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Vannes ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      }
    );
  }

  if (cityName === "Paris") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients situés à Paris ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Paris, en petite couronne ou ailleurs en Île-de-France. Les échanges se font essentiellement en visio ou par téléphone, ce qui évite de perdre du temps dans les déplacements.",
      },
      {
        q: "Votre approche convient-elle aux professions libérales et cabinets à Paris ?",
        a: "Oui. Les sites vitrines statiques sont particulièrement adaptés aux avocats, experts-comptables, consultants et petites structures B2B : pages claires, mise en avant des expertises, temps de chargement rapides et structure pensée pour le référencement local et sectoriel.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Paris ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      },
      {
        q: "Un site vitrine à Paris doit-il forcément coûter 15 000€ ou plus ?",
        a: "Non. Les budgets à 15 000€ ou 20 000€ que l’on voit sur les sites d’agence à Paris correspondent souvent à des projets très complets (équipe pluridisciplinaire, ateliers longs, e‑commerce, intégrations complexes, etc.). Pour un site vitrine statique ciblé professions libérales ou TPE B2B, un budget plus raisonnable suffit généralement, à définir sur devis. L’essentiel se joue sur le contenu, la clarté de l’offre et la vitesse du site, pas sur la complexité technique.",
      },
      {
        q: "En quoi êtes-vous différent d’une agence web à Paris ?",
        a: "Je ne suis pas une grosse agence web avec des équipes et des process lourds, mais un studio spécialisé en sites vitrines statiques sobres pour professions libérales et TPE B2B. Vous échangez directement avec la personne qui conçoit et réalise le site, le périmètre est clair, et on évite les fonctionnalités inutiles qui complexifient la maintenance.",
      }
    );
  }

  if (cityName === "Boulogne-Billancourt") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients basés à Boulogne-Billancourt ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Boulogne-Billancourt, Issy-les-Moulineaux, Paris 16e ou plus largement dans l’ouest parisien. Les échanges se font principalement en visio ou par téléphone, ce qui permet d’avancer vite malgré des agendas chargés.",
      },
      {
        q: "Votre approche convient-elle aux agences média et startups tech de Boulogne-Billancourt ?",
        a: "Oui. Les sites vitrines statiques sont particulièrement adaptés aux agences, studios et startups : pages claires, mise en avant de vos références, temps de chargement rapides et structure pensée pour le SEO sur vos mots-clés de niche plutôt que sur des dizaines de pages inutiles.",
      },
      {
        q: "Pouvez-vous reprendre un site existant (WordPress, Joomla…) basé à Boulogne-Billancourt ?",
        a: "Oui. Je peux auditer votre site existant et, si nécessaire, proposer une refonte vers un site vitrine statique plus léger. L’objectif est de simplifier la technique, d’améliorer la vitesse et de garder uniquement ce qui sert vos prospects.",
      }
    );
  }

  if (cityName === "Issy-les-Moulineaux") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des entreprises d’Issy-les-Moulineaux ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Issy-les-Moulineaux, Boulogne-Billancourt, Paris 15e ou plus largement dans l’ouest parisien. Les échanges se font majoritairement en visio, ce qui s’intègre bien à votre organisation déjà très digitale.",
      },
      {
        q: "Votre approche convient-elle aux médias, télécoms et startups à Issy ?",
        a: "Oui. Les sites vitrines statiques sont particulièrement adaptés aux entreprises des médias, télécoms, numériques ou services B2B : peu de dépendances techniques, un socle rapide et une concentration sur le contenu qui compte vraiment pour vos prospects.",
      },
      {
        q: "Pouvez-vous travailler avec une équipe produit ou marketing déjà structurée ?",
        a: "Oui. Je peux intervenir comme renfort externe pour structurer l’arborescence, rédiger ou challenger les contenus et intégrer le site vitrine à votre écosystème (outils de prise de rendez-vous, newsletter, CRM léger) sans tout complexifier.",
      }
    );
  }

  if (cityName === "Levallois-Perret") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des entreprises situées à Levallois-Perret ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Levallois-Perret, Neuilly, Clichy ou Paris ouest. L’essentiel se passe en visio ou par téléphone, ce qui limite les pertes de temps en déplacements.",
      },
      {
        q: "Votre approche convient-elle aux agences et cabinets à Levallois ?",
        a: "Oui. Les agences de communication, cabinets de conseil, indépendants et TPE de services ont besoin de sites clairs, rapides, qui reflètent leur sérieux sans exiger une refonte permanente. C’est exactement le terrain de jeu des sites vitrines statiques que je conçois.",
      },
      {
        q: "Pouvez-vous m’aider si mon site actuel a déjà été fait par une grosse agence ?",
        a: "Oui. Nous pouvons partir d’un audit de votre site actuel (contenus, structure, technique) et décider ensemble s’il faut garder certains éléments ou repartir sur un site vitrine statique plus simple, plus rapide et plus facile à mettre à jour.",
      }
    );
  }

  if (cityName === "Neuilly-sur-Seine") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients basés à Neuilly-sur-Seine ?",
        a: "Non. Je peux vous accompagner si vous êtes à Neuilly, Paris 16e, Levallois ou dans les environs. Les rendez-vous se font facilement en visio, ce qui permet d’avancer sans contraintes logistiques.",
      },
      {
        q: "Votre approche convient-elle aux professions libérales à Neuilly ?",
        a: "Oui. Les professions libérales, cabinets de conseil et de gestion de patrimoine ont besoin de sites sobres, crédibles et très lisibles. Les sites vitrines statiques permettent d’obtenir ce résultat sans multiplier les plugins et les risques de panne.",
      },
      {
        q: "Pouvez-vous travailler sous contrainte de discrétion sur les cas clients ?",
        a: "Oui. Nous pouvons travailler avec des exemples anonymisés, des formulations prudentes et des contenus validés par vos juristes ou votre conformité, tout en gardant un site attractif et clair pour vos prospects.",
      }
    );
  }

  if (cityName === "Courbevoie") {
    items.push(
      {
        q: "Intervenez-vous pour des sociétés situées autour de La Défense (Courbevoie, Puteaux, etc.) ?",
        a: "Oui. Je peux vous accompagner si vous êtes basé à Courbevoie, Puteaux, La Défense ou dans les communes proches. Les échanges se font en visio, ce qui est particulièrement adapté aux agendas serrés des équipes conseil, ESN ou finance.",
      },
      {
        q: "Votre approche convient-elle aux ESN, cabinets de conseil et acteurs de la finance ?",
        a: "Oui. Un site vitrine statique est parfaitement adapté pour présenter vos offres, vos expertises sectorielles et vos références, avec un temps de chargement court et une structure claire, sans architecture complexe de portail.",
      },
      {
        q: "Pouvez-vous intégrer ou reprendre un blog existant orienté expertise ?",
        a: "Oui. Nous pouvons soit intégrer quelques articles clés à la nouvelle structure, soit garder votre blog séparé et faire du site vitrine la porte d’entrée claire vers vos contenus d’expertise.",
      }
    );
  }

  if (cityName === "Nanterre") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des structures basées à Nanterre ?",
        a: "Non. Je peux vous accompagner si vous êtes à Nanterre, Rueil-Malmaison, La Défense ou dans les villes voisines. Les rendez-vous se font en visio ou par téléphone.",
      },
      {
        q: "Votre approche convient-elle aux structures proches des institutions (université, justice, etc.) ?",
        a: "Oui. Les structures proches des institutions, des universités ou de la justice ont besoin de sites clairs, sérieux et simples d’usage. Un site vitrine statique répond très bien à ces besoins sans exiger une grosse équipe technique.",
      },
      {
        q: "Pouvez-vous travailler avec des équipes qui manquent de temps pour rédiger ?",
        a: "Oui. Je peux vous aider à structurer et à rédiger les contenus principaux à partir d’entretiens courts, afin de ne pas ajouter une charge rédactionnelle lourde à vos équipes.",
      }
    );
  }

  if (cityName === "Saint-Denis") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des structures basées à Saint-Denis ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Saint-Denis, Saint-Ouen, Aubervilliers ou ailleurs en Seine-Saint-Denis. Les rendez-vous se font surtout en visio, ce qui convient bien aux équipes qui ont peu de temps disponible.",
      },
      {
        q: "Votre approche convient-elle aux acteurs autour du Stade de France (événementiel, sécurité, logistique) ?",
        a: "Oui. Les sites vitrines statiques conviennent très bien aux entreprises de l’événementiel, de la sécurité, de la logistique et aux associations : pages claires, mise en avant de vos prestations, formulaires simples et contenus structurés pour des recherches locales comme votre métier + Saint-Denis.",
      },
      {
        q: "Pouvez-vous travailler avec des collectivités ou associations basées à Saint-Denis ?",
        a: "Oui. Je peux adapter le ton, la structure et les contraintes de votre site aux réalités des collectivités, associations ou structures publiques : accessibilité, clarté de l’information, formulaires de contact simples et pages faciles à parcourir sur mobile.",
      }
    );
  }

  if (cityName === "Créteil") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des acteurs publics ou médicaux à Créteil ?",
        a: "Non. Je peux vous accompagner si vous êtes un service public, une structure de santé, un cabinet ou une entreprise privée basée à Créteil ou dans le Val-de-Marne. L’important est d’avoir un besoin de site vitrine clair et maîtrisable.",
      },
      {
        q: "Votre approche convient-elle aux besoins d’accessibilité et d’information des usagers ?",
        a: "Oui. Nous nous concentrons sur une structure lisible, des contenus clairs et une performance correcte, ce qui est essentiel pour des sites destinés à des usagers, patients ou familles qui consultent souvent sur mobile.",
      },
      {
        q: "Pouvez-vous travailler à partir de documents internes ou de plaquettes existantes ?",
        a: "Oui. Nous pouvons partir de vos plaquettes, documents internes ou pages existantes pour construire un site vitrine plus synthétique et plus facile à parcourir.",
      }
    );
  }

  if (cityName === "Cergy") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des structures basées à Cergy-Pontoise ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Cergy, Pontoise ou dans les communes voisines. Les échanges se font principalement en visio, ce qui simplifie l’organisation.",
      },
      {
        q: "Votre approche convient-elle aux PME de services et structures d’enseignement ?",
        a: "Oui. Les PME de services et les structures d’enseignement supérieur ont besoin de sites clairs, rapides et faciles à gérer au quotidien. Un site vitrine statique répond très bien à ces besoins sans complexifier votre organisation.",
      },
      {
        q: "Pouvez-vous m’aider si je n’ai pas de service communication dédié ?",
        a: "Oui. Nous pouvons vous accompagner sur l’arborescence, le choix des rubriques et la rédaction d’une première version des contenus, afin que vous n’ayez pas tout à faire seul.",
      }
    );
  }

  if (cityName === "Versailles") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients de Versailles et des Yvelines ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Versailles, Le Chesnay-Rocquencourt, Vélizy ou d’autres villes des Yvelines. Les rendez-vous se font généralement en visio.",
      },
      {
        q: "Votre approche convient-elle aux professions libérales et acteurs du tourisme à Versailles ?",
        a: "Oui. Les professions libérales, cabinets, structures touristiques et culturelles ont besoin de sites à la fois sobres, élégants et simples à maintenir. Un site vitrine statique est idéal pour cela.",
      },
      {
        q: "Pouvez-vous respecter une charte graphique existante (logo, couleurs, etc.) ?",
        a: "Oui. Nous pouvons reprendre votre charte graphique existante et l’adapter à un site vitrine statique moderne, sans repartir de zéro sur votre identité.",
      }
    );
  }

  if (cityName === "Montreuil") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des clients à Montreuil ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Montreuil, Bagnolet, Vincennes ou dans l’est parisien. Les échanges se font simplement en visio.",
      },
      {
        q: "Votre approche convient-elle aux associations, collectifs ou structures de l’ESS ?",
        a: "Oui. Un site vitrine statique est particulièrement adapté aux besoins des associations, collectifs et structures de l’ESS : peu de maintenance, un site rapide, et une structure simple pour présenter vos actions, votre équipe et vos appels à soutien.",
      },
      {
        q: "Pouvez-vous travailler avec un budget limité tout en restant professionnel ?",
        a: "Oui. L’idée est justement de proposer un site vitrine statique sobre et bien structuré, qui reste maîtrisable en budget tout en renvoyant une image professionnelle et soignée.",
      }
    );
  }

  if (cityName === "Montauban") {
    items.push(
      {
        q: "Travaillez-vous uniquement avec des entreprises de Montauban ?",
        a: "Non. Je peux vous accompagner si vous êtes basé à Montauban, mais aussi dans le Tarn-et-Garonne (Moissac, Castelsarrasin, etc.). Les échanges se font en visio ou par téléphone, ce qui laisse de la flexibilité même avec des plannings industriels chargés.",
      },
      {
        q: "Votre approche convient-elle aux secteurs agro, logistique et aéronautique à Montauban ?",
        a: "Oui. Les sites vitrines statiques conviennent très bien aux entreprises de l’agroalimentaire, de la logistique ou de l’aéronautique : pages claires, mise en avant des prestations et des références, temps de chargement rapides et structure pensée pour le référencement local.",
      },
      {
        q: "Combien de temps dure un projet de création de site à Montauban ?",
        a: "Le calendrier dépend du contenu à préparer et des validations. Nous le convenons ensemble au devis.",
      }
    );
  }

  return items;
};

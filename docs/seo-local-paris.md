# SEO local et visibilité dans les réponses des moteurs

Base Cloudflare `recette/workers-free`, commit `795852f`. Aucune publication. Les observations avant modification viennent du HTML Next local, celles après modification du Worker OpenNext compilé localement.

## Comparaison des trois pages

| Page | Avant | Après |
| --- | --- | --- |
| Accueil | Titre « Création et mise à jour de sites web pour les commerces de proximité ». Description limitée aux services, horaires et contact. | « Création et mise à jour de sites pour commerces à Paris ». La description distingue création sur devis et prestation ponctuelle à 39 € HT. Liens vers Paris et WooCommerce. |
| Services | « Mise à jour de site web pour commerces ». Un seul Service regroupait mise à jour, création et refonte. | « Site et fiche Google • Mise à jour à 39 € HT ». Une page et une fiche existantes. Exemple des dimanches exceptionnels, validation Google, lien vers le guide. |
| Paris | « Création de site vitrine à Paris pour commerces et indépendants ». Conseils généraux sur l’adresse et les horaires. | « Création de site vitrine à Paris pour les commerces ». Exemple hypothétique de boutique en cour, accès depuis le métro, repère photo et distinction entre fermeture et retrait. Les indépendants restent dans le texte. |

Les titres des deux pages internes conservent le suffixe du domaine. Les réponses et les liens sont dans le HTML. La création reste sur devis. Le tarif, les contacts, les règles Cloudflare, le code de mesure et les préférences de consentement sont inchangés.

### Vérifications des données structurées

- Services et Paris avaient `"item":"/"` dans BreadcrumbList. Le HTML contient désormais `"item":"https://www.smarterlogicweb.com/"`. Sur Paris, le deuxième élément passe de `/services` à `https://www.smarterlogicweb.com/services`. La dernière position garde son libellé. Les liens de navigation restent internes.
- Accueil avec Organization, nom et URL. Paris avec Service et zone City Paris, sans prétendre y avoir un établissement. Services avec Offer attachée à la seule mise à jour, PriceSpecification à 39 EUR et `valueAddedTaxIncluded: false`. Aucun avis ou résultat ajouté. JSON-LD lu et analysé dans Chromium. Les résultats enrichis et les citations par les moteurs restent à observer.

### Sources et ligne éditoriale

Les cartes relient les cas détaillés et leurs sources aux offres. BMS Ventousage montre comment préparer une [demande de devis](https://bmsventouse.fr/contact/) et renvoie vers la vitrine. Café de Papà relie [choix du café](https://lacampina.fr/cafes/) et [retrait](https://lacampina.fr/nos-boutiques/) à WooCommerce. Pour [Charlotte Fleury](https://charlottegraphiste.com/), la création du site est distincte des œuvres de la graphiste. Sources documentées dans `config/blog-cases.ts` et `config/blog-charlotte.ts`, sans nouvelle validation en ligne des sites tiers. MB Fret reste signalé comme indisponible.

Revue des titres et recherche thématique dans les 139 fichiers Markdown du blog, puis lecture des cas et du guide public. Les archives abordent déjà le choix entre fiche et site, le SEO local, le coût de passage au commerce en ligne et les erreurs de devis. Le guide public explique déjà quoi vérifier sur la fiche. Deux pistes complémentaires, sans créer de nouvelle URL ni republier d’archive :

1. **Du trottoir au comptoir** — tester le trajet sur téléphone avec une personne qui ne connaît pas la boutique. Montrer les photos à prendre pour une entrée en cour, les indications d’accès à confirmer et un modèle de bloc « venir sur place ». Relier à la création à Paris.
2. **Retrait en boutique quand les horaires diffèrent** — exemple de commande du vendredi, tableau des heures limites par point de retrait et vérification entre fiche produit, confirmation et boutique. Distinguer correction ponctuelle et configuration WooCommerce sur devis.

## Contrôles reproductibles

Node 24.22.3, pnpm 10.32.1, Chromium et Playwright Python 1.62.0. Depuis la racine, en environnement de test uniquement :

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test:ci
pnpm lint
export NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false TZ=UTC
export NEXT_PUBLIC_ANALYTICS_PROVIDER=gtm NEXT_PUBLIC_GTM_ID=GTM-LOCALTEST
export CHROMIUM_PATH=/usr/bin/chromium
pnpm cf:build
bash tests/ci-worker.sh
pnpm exec wrangler dev --local --ip 127.0.0.1 --port 18211 --local-protocol https
# Dans un autre terminal
CHROMIUM_PATH=/usr/bin/chromium WORKER_PORT=18211 python tests/seo-public.py
```

75 tests unitaires réussis. Build, types et lint réussis avec avertissements existants sur les images. Les 153 pages générées au build ne déterminent pas l’indexation. Sur le Worker local, le sitemap correspond aux 21 chemins approuvés. Pour chacun, HTTP 200, canonical unique conforme, sans noindex HTML ou HTTP. Robots.txt annonce le sitemap et permet les chemins approuvés. Même résultat pour les trois pages prioritaires avec les agents simulés Googlebot et OAI-SearchBot. Les deux modes d’indexation passent, ainsi que les quatre scénarios de consentement FR et EN à 390 et 1 440 px (refus, accord, clics et retrait). Les tests de restriction des archives se font uniquement sur la copie locale.

### Mobile

Une navigation par page dans un contexte Chromium vierge, 390 × 844, tactile, CPU ralenti ×4, latence simulée 100 ms et débit descendant 1,6 Mbit/s. Observation via PerformanceObserver jusqu’à deux secondes après chargement, puis axe-core 4.10.3, règles WCAG 2.0 et 2.1 A/AA. H1 unique, langue fr, largeur du document 390 px sur chaque page.

| Page | LCP local | Décalage cumulé observé | Violations axe détectées |
| --- | ---: | ---: | ---: |
| Accueil | 1 012 ms | 0 | 0 |
| Services | 1 068 ms | 0 | 0 |
| Paris | 1 012 ms | 0 | 0 |

Mesures ponctuelles de laboratoire. Elles ne démontrent ni gain de vitesse ni conformité complète. Contrôler au clavier et au lecteur d’écran avant validation, puis suivre LCP, INP et CLS terrain au 75e percentile mobile lorsque les données sont disponibles.

### Production à vérifier avant validation

Le proxy de l’environnement a refusé la connexion HTTPS (CONNECT 403). La réponse HTTP 403 du proxy ne permet pas de conclure sur les redirections. Depuis un réseau autorisé, lancer `env -u WORKER_PORT python tests/seo-public.py`. Le script s’arrête au premier échec. Il utilise seulement les 21 chemins locaux, robots.txt et sitemap.xml, sans suivre les redirections ni parcourir les liens découverts. Vérifier les 301/308 des trois pages en HTTP avec et sans www et en HTTPS sans www. Le Worker ne gère lui-même que le domaine nu HTTPS. Confirmer la règle HTTP dans Cloudflare avant toute modification.

Conserver la sortie avant puis après mise en ligne autorisée. Un agent simulé ne prouve pas l’accès depuis les IP réelles. Comparer les journaux Cloudflare des robots vérifiés avec les plages publiées par Google et OpenAI, rechercher blocages et challenges, et vérifier les URL avec le test en direct Search Console. Ne pas désactiver la protection globale.

## Suivi après validation

- À J0, exporter les 28 jours complets précédents dans Search Console, recherche Web, France, mobile puis tous appareils, par URL. Séparer marque et hors marque, puis création de site à Paris et mise à jour de fiche. Comparer clics, impressions, CTR et position sur 28 jours complets après réexploration. Garder les volumes et signaler saisonnalité et faibles effectifs. Vérifier indexation et canonical choisie pour chaque page.
- Dans GA4, comparer les mêmes périodes par page de destination et source/support de session. Distinguer recherche naturelle et référents visibles tels que chatgpt.com. Suivre la part des sessions avec au moins un `contact_click` par méthode, sur les sessions mesurées du segment. Un clic ne confirme aucune prise de commande. Les refus et les référents absents limitent la couverture. Voir [le protocole de consentement](audience-ga4.md).
- Pour les réponses génératives, répéter les mêmes questions datées sur les deux offres, en français et à localisation constante. Consigner URL citée, exactitude du prix HT et périmètre. Distinguer citation, visite et prise de contact. Aucun envoi de données personnelles.

## Manifeste ARD et Lighthouse 13.9.0

Le rapport PageSpeed fourni pour l’accueil canonique du 22 décembre 2026 indique quatre scores de 100 et 2/3 en navigation agentique. Le chargement du manifeste a échoué avant validation. Au commit `031d68c`, aucun manifeste ARD n’était présent. Le Worker local répondait 404 HTML aux deux chemins de découverte. Sans signal explicite, Lighthouse 13.9.0 a classé ce 404 comme non applicable. Le statut précis reçu par PageSpeed reste inconnu car le proxy empêche la vérification en production.

Le fichier statique `public/.well-known/ard.json` contient une seule ressource JSON-LD intégrée, une liste de cinq pages publiques. Aucune interface d’action, donnée de contact privée ou URL hors sitemap. Aucun changement de robots.txt, des règles d’indexation ou du code client. Les agents peuvent le découvrir directement sans lien de préchargement.

Pour isoler l’effet du fichier, le même Worker compilé a été testé avant et après ajout du fichier dans les assets locaux. Le GET renvoie 200 et application/json. Le validateur ConformanceTester de Lighthouse 13.9.0 ne signale aucune erreur ni aucun avertissement. L’entrée passe aussi le schéma Draft 2020-12 livré avec Lighthouse (`third-party/ard/spec/schemas/ard-entry.schema.json`). Le test `tests/public_worker_robots.py` contrôle la réponse du Worker et l’appartenance de chaque lien aux 21 URL du sitemap.

| Accueil mobile local | Performances | Accessibilité | Bonnes pratiques | SEO | Navigation agentique |
| --- | ---: | ---: | ---: | ---: | --- |
| Avant | 100 | 100 | 100 | 100 | 2/2 applicables |
| Après, essai 1 | 99 | 100 | 100 | 100 | 3/3 |
| Après, essai 2 | 100 | 100 | 100 | 100 | 3/3 |
| Après, essai 3 | 100 | 100 | 100 | 100 | 3/3 |

Lighthouse CLI 13.9.0, profil mobile par défaut, Chromium avec résolution locale du nom canonique vers le Worker HTTPS. L’audit `ard-schema` obtient 1/1 aux trois essais. Aucune requête ARD dans la liste des ressources du chargement normal. Après publication autorisée, vérifier le GET public et relancer PageSpeed mobile sur l’accueil canonique. Les résultats locaux ne garantissent pas le score en production.

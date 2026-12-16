# Mesure d’audience du site Smarter Logic Web

Le code est inactif par défaut. Ne pas renseigner d’ID sur un site de recette public
ni réutiliser l’ID d’un autre projet. Réutiliser la propriété GA4 du site si elle
existe. Pour une recette avec une propriété de test dédiée, définir au build
`NEXT_PUBLIC_ANALYTICS_PROVIDER=ga` et `NEXT_PUBLIC_GA_ID=G-…`.

## Avant activation

- Dans la propriété GA4, **désactiver la mesure améliorée** (y compris les clics sortants),
  les signaux Google et les fonctionnalités publicitaires. Le site envoie déjà
  les événements nécessaires et ne transmet pas les coordonnées de contact.
- Valider les mentions FR/EN et les réglages de conservation des données de la
  propriété avant activation. Vérifier également l’absence d’un autre tag ou
  d’une injection d’Analytics dans Cloudflare. Ne pas changer les DNS.
- Comparer sur une fenêtre vierge : zéro requête Google avant choix, après refus
  et après retrait; après accord, une page vue par changement de chemin et un
  `contact_click` par clic WhatsApp/e-mail. Vérifier en réseau et dans DebugView.
  Tester Android, iPhone et ordinateur. Vérifier les hôtes de collecte autorisés
  par la CSP, les attributs de consentement et l’absence de numéros, adresses
  e-mail ou chaînes de requête dans les charges utiles.
- Test de reprise : la navigation après refus reste sans collecte; « Gérer les
  cookies » permet de revenir sur son choix; après retrait la page recharge sans
  le script et les cookies GA standards sont supprimés pour le domaine courant.
- Les clics représentent une intention, pas un prospect confirmé. Réconcilier
  les demandes reçues dans la boîte pro / WhatsApp sous forme de totaux, sans
  exporter de données personnelles dans GA4.
- Piloter chaque semaine les clics issus de Google (Search Console), les
  visites mesurées (GA4, consentement uniquement), les clics par canal et les
  vraies demandes reçues. Pour la Search Console, contrôler d’abord les
  propriétés existantes et l’indexabilité réelle avant de soumettre le sitemap.

Sources : [Google, consentement mode de base](https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=fr),
[Google, éviter la collecte de données identifiantes](https://support.google.com/analytics/answer/6366371?hl=fr),
[CNIL, mesure d’audience](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience).

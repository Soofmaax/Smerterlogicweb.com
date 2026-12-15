# Recette Cloudflare de Smarter Logic Web

Cette branche dérive de main au commit c1967d1cabb6dce98255264f3846c388fa79656e. Utiliser un clone dédié et vierge, Node 22.18 ou plus récent et pnpm 10.32.1. La branche retire le fichier .env.local suivi dans main. Si le changement est appliqué par patch, retirer ce fichier du clone de recette avant toute installation ou compilation. Ne copier aucun fichier de configuration de production.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false pnpm cf:build
WRANGLER_SEND_METRICS=false pnpm exec wrangler deploy --dry-run --outdir /tmp/smarterlogicweb-dry
WRANGLER_SEND_METRICS=false pnpm cf:preview
```

Le Worker n'a ni route de domaine personnalisé ni stockage persistant. Les fichiers Markdown et les newsletters sont préparés à la compilation. Une modification de ces fichiers demande une nouvelle compilation. Les images sont servies sans transformation Cloudflare. Les fichiers de polices latines et leurs licences sont dans app/fonts.

## Formulaire

Sur /contact et /en/contact, utiliser uniquement des données fictives. Le navigateur envoie un POST JSON vers /api/contact. Le serveur contrôle l'origine, le format, la taille en octets, le consentement et les champs. Le champ piège doit rester vide. Une réussite renvoie HTTP 200 et {"simulated":true}. Le formulaire et son serveur n'enregistrent aucun champ et n'appellent aucun fournisseur de messagerie. Les liens e-mail et WhatsApp ouvrent les applications habituelles.

Le transport serveur est simulé par défaut. Seul CONTACT_MODE=live active le chemin Resend. Il exige RESEND_API_KEY (secret Worker), CONTACT_FROM (adresse vérifiée chez le fournisseur) et une liaison de limitation de fréquence CONTACT_RATE_LIMIT, à définir pour un Worker de production distinct. Le destinataire est fixé côté serveur à sonia@smarterlogicweb.com. Reply-To reçoit l’adresse validée. Une clé d’idempotence accompagne les tentatives répétées ; le fournisseur reçoit uniquement un message texte. Les réponses 429 et 503 ne contiennent ni donnée de contact ni détail du fournisseur. Aucun de ces réglages n’est activé pour la recette. La vérification de la boîte en émission et réception, le libellé du formulaire réel et les informations de confidentialité sont des préalables à l’activation.

## Avant le changement de domaine

Contrôler les temps CPU et le démarrage à froid sur le compte Free, les parcours métier et villes, le blog bilingue, les PDF, le manifeste et les liens externes. Les rapports CSP, Analytics, les pixels et IndexNow sont désactivés. Les envois de PDF, les abonnements et le collecteur CSP sont bloqués sur le Worker de recette. Les services qui nécessitent des identifiants de production ne sont pas validés. Prévoir séparément la restauration du référencement, des intégrations souhaitées et de la politique de cache avant toute bascule.

Les formulaires Netlify secondaires (association et formulaire caché Easter Eggs) ne sont pas migrés. Le Worker refuse leur POST vers /merci. Sanity Studio reste inclus dans le bundle, mais sa connexion au projet de production est bloquée par la politique CSP de recette.

### Validation éditoriale et légale avant publication

- Faire confirmer par Sonia la dénomination, le statut, le siège ou l’adresse professionnelle de publication, l’immatriculation applicable, le responsable de publication et les coordonnées publiables.
- Vérifier l’identité, l’adresse et le contact de l’hébergeur réellement retenu. Valider les deux langues.
- Documenter la finalité du contact, les destinataires, le fournisseur de messagerie, les durées de conservation, les droits et le canal d’exercice. Revoir les traceurs réellement activés.
- Valider les CGV avec le périmètre des prestations, les prix réellement proposés, TVA applicable, paiement, livraison, résiliation et traitement des réclamations. Confirmer les droits de citation et d’image de chaque référence.
- Offre confirmée : 99 € pour une page existante et une fiche Google, hors création et refonte. Faire préciser HT/TTC avant mise en ligne. Siège et SIREN confirmés dans les mentions. Café de Papà autorisé ; Charlotte, graphiste, reste à préciser et ne figure pas au portfolio.

### Séquence de bascule distincte

1. Archiver la version en service, la configuration et les valeurs DNS nécessaires au retour arrière. Obtenir une validation éditoriale, juridique, technique et de la boîte professionnelle.
2. Mesurer le démarrage à froid et le CPU par requête sur le compte Free autorisé, notamment l’accueil, le blog, les pages ville et le contact. Vérifier les erreurs et le quota journalier sur trafic représentatif.
3. Construire une configuration de production séparée. Dans la recette, conserver X-Robots-Tag, les métadonnées noindex et robots.txt Disallow. En production, revoir séparément les en-têtes Worker, ceux des assets statiques, les métadonnées et robots.txt. Garder merci, les utilitaires et l’administration hors index.
4. Vérifier les canonicals et les alternances FR/EN sur le domaine final ; vérifier les URLs 200 du sitemap, l’exclusion des confirmations et les liens internes. Comparer les pages création/refonte par ville : supprimer du sitemap les doublons sans matière locale validée, décider d’une consolidation, d’un canonical ou d’un noindex avant indexation.
5. Après autorisation de bascule, tester les URL prioritaires sur le domaine. Si les erreurs, le CPU ou le contact dépassent les seuils convenus, rétablir la version et le routage précédents, puis vérifier de nouveau. Garder IndexNow et la télémétrie désactivés tant que leur activation n’a pas été décidée.

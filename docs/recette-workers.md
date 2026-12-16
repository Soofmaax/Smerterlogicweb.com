# Recette Cloudflare de Smarter Logic Web

Cette branche dérive de main au commit c1967d1cabb6dce98255264f3846c388fa79656e. Utiliser un clone dédié et vierge, Node 22.18 ou plus récent et pnpm 10.32.1. La branche retire le fichier .env.local suivi dans main. Si le changement est appliqué par patch, retirer ce fichier du clone de recette avant toute installation ou compilation. Ne copier aucun fichier de configuration de production.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false pnpm cf:build
WRANGLER_SEND_METRICS=false pnpm exec wrangler deploy --dry-run --outdir /tmp/smarterlogicweb-dry
WRANGLER_SEND_METRICS=false pnpm cf:preview
```

Les fichiers Markdown et les newsletters sont préparés à la compilation. Une modification de ces fichiers demande une nouvelle compilation. Les images sont servies sans transformation Cloudflare. Les fichiers de polices latines et leurs licences sont dans app/fonts.

## Contact servi

Le parcours public part de l’accueil français ou anglais et conduit à une page de contact avec le lien WhatsApp professionnel. Le lien ouvre WhatsApp à l’initiative du visiteur. La vérification locale porte sur sa destination et ne nécessite aucun envoi.

Le Worker renvoie 403 pour les API de contact, d’abonnement, d’envoi de PDF et de rapport CSP. La route Next de soumission de contact est également fermée. Le gestionnaire conservé dans `lib/contact-handler.ts` est testé isolément avec un transport factice. Un changement de variable ne suffit pas à ouvrir la route. Toute activation future nécessite une validation distincte de la boîte professionnelle, des paramètres serveur et du parcours réel.

## Configuration et contrôles

`wrangler.jsonc` définit le point d’entrée `preview-worker.js` et les assets OpenNext. Le fichier ne déclare aucun domaine personnalisé. Les réglages externes du compte Cloudflare sont distincts du dépôt. Vérifier le manifeste historique (308), les contacts FR/EN, le menu au clavier et les en-têtes noindex sur le Worker local. Le dry-run mesure la taille sans publier. La limite de taille Free est de 64 Mio non compressés ; vérifier aussi les limites CPU lors d’une revue d’exploitation séparée.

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

## Test navigateur local

Avec le Worker local sur le port 8787 et Python dans un environnement virtuel :

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
python tests/worker_journey.py
```

La variable facultative `CHROMIUM_PATH` permet de sélectionner un Chromium déjà installé.

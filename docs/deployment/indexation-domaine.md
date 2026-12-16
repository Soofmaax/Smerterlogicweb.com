# Indexation du domaine officiel

La liste `publicPages` dans `public-indexing.js` alimente le sitemap public et la décision par requête. Le Worker autorise uniquement les requêtes GET ou HEAD en HTTPS sur le domaine canonique exact, pour un chemin listé et avec `SLW_PUBLIC_INDEXING=on`. Le domaine nu redirige vers www pour les chemins ouverts. Les paramètres de requête ne sont pas repris dans cette redirection.

Le Worker transmet la décision à Next, qui construit les métadonnées de la réponse HTML et celles des navigations côté client. Les en-têtes HTTP restent restrictifs par défaut. La page Paris précompilée possède des métadonnées neutres et dépend de l’en-tête HTTP pour son exclusion en aperçu. Les pages explicitement restreintes conservent leurs propres métadonnées.

Le sitemap public contient les seules URL approuvées. Les autres hôtes et le mode désactivé utilisent le comportement de repli de Next, avec un robots.txt restrictif et un sitemap générique distinct. Noindex ne contrôle pas l’accès aux contenus.

## Vérifier localement

Avec Node et pnpm aux versions du projet, préparer la compilation sans secrets :

```sh
pnpm install --frozen-lockfile --ignore-scripts
TZ=UTC pnpm test:ci
NEXT_TELEMETRY_DISABLED=1 TZ=UTC pnpm cf:build
WRANGLER_SEND_METRICS=false pnpm exec wrangler deploy --dry-run --outdir /tmp/slw-dry-run
WRANGLER_SEND_METRICS=false pnpm exec wrangler dev --local --local-protocol https --port 8199
```

Dans un autre terminal, avec Python Playwright et Chromium installés :

```sh
WORKER_PORT=8199 EXPECT_PUBLIC_INDEXING=on python tests/public_worker_robots.py
```

Pour le contrôle négatif, redémarrer le même Worker local avec `--var SLW_PUBLIC_INDEXING:off` et relancer le test avec `EXPECT_PUBLIC_INDEXING=off`. Si Chromium est installé par le système, indiquer son chemin dans `CHROMIUM_PATH`. Le navigateur associe les deux noms de domaine à la boucle locale.

Après un changement autorisé, vérifier la liste exacte des URL du sitemap, les canonicals, les réponses GET/HEAD et le DOM après navigation sur les deux hôtes. Contrôler également les erreurs 404, la redirection du domaine nu et les pages protégées. Un retour à la configuration désactivée rétablit les en-têtes de protection ; le changement sur le compte et toute opération Search Console relèvent d’une intervention distincte.

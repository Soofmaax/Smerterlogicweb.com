# Bascule d’indexation après validation du domaine

La variante conserve le noindex partout. Une fois le design et le domaine canonique confirmés :

1. Recenser les sources de noindex (en-têtes Worker et Next, métadonnées HTML, robots.txt et fichiers statiques). Appliquer la décision selon le nom d’hôte exact de la requête. Tout hôte inconnu, workers.dev inclus, garde son noindex et son robots.txt restrictif. Isoler les caches par hôte, y compris les réponses générées au build.
2. Sur le seul domaine canonique validé, autoriser les pages publiques dans robots.txt et supprimer leurs directives noindex HTML et HTTP. Exclure les pages merci, les URL techniques et les doublons locaux du sitemap. Vérifier canonical et hreflang FR/EN. Garder les pages privées ou sans valeur de recherche hors index.
3. Avant activation puis après, contrôler sur les deux hôtes les réponses GET de /, /en, /contact, /robots.txt, /sitemap.xml et une URL inconnue : statut, corps HTML, directives HTTP, liens absolus et 404. Tester les deux ordres de visite pour détecter une fuite de cache.
4. Soumettre le sitemap du domaine officiel après contrôle. Pour revenir en arrière, restaurer la version précédente avec noindex, invalider les réponses mises en cache et répéter les contrôles.

## Premier lot : activation sur le domaine officiel

Après validation des pages et de leur ouverture à Google, la branche déployée
déclare `SLW_PUBLIC_INDEXING=on` dans `wrangler.jsonc`. La valeur est ainsi
réappliquée à chaque déploiement sans changement DNS. Seuls les 12 chemins publics validables, sur
`www.smarterlogicweb.com`, peuvent devenir indexables. Le site de recette,
les hôtes inattendus, les pages d’administration, de confirmation et les pages
locales ou articles non revus restent inchangés. Le sitemap live est limité
aux 12 pages de ce premier lot, pas aux 262 URL auparavant listées.

Après activation autorisée : vérifier les pages, le robots.txt réellement
servi (Cloudflare peut le compléter), le sitemap et le noindex sur workers.dev.
Vérifier aussi les 404, les redirections apex vers www et l’alternance FR/EN.
Ne soumettre le sitemap à la propriété Search Console convenable qu’après
ces contrôles. Remettre `SLW_PUBLIC_INDEXING` à `off` dans `wrangler.jsonc` et redéployer pour rétablir les protections ; en urgence, revenir à la dernière version protégée.

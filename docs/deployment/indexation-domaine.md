# Bascule d’indexation après validation du domaine

La variante conserve le noindex partout. Une fois le design et le domaine canonique confirmés :

1. Recenser les sources de noindex (en-têtes Worker et Next, métadonnées HTML, robots.txt et fichiers statiques). Appliquer la décision selon le nom d’hôte exact de la requête. Tout hôte inconnu, workers.dev inclus, garde son noindex et son robots.txt restrictif. Isoler les caches par hôte, y compris les réponses générées au build.
2. Sur le seul domaine canonique validé, autoriser les pages publiques dans robots.txt et supprimer leurs directives noindex HTML et HTTP. Exclure les pages merci, les URL techniques et les doublons locaux du sitemap. Vérifier canonical et hreflang FR/EN. Garder les pages privées ou sans valeur de recherche hors index.
3. Avant activation puis après, contrôler sur les deux hôtes les réponses GET de /, /en, /contact, /robots.txt, /sitemap.xml et une URL inconnue : statut, corps HTML, directives HTTP, liens absolus et 404. Tester les deux ordres de visite pour détecter une fuite de cache.
4. Soumettre le sitemap du domaine officiel après contrôle. Pour revenir en arrière, restaurer la version précédente avec noindex, invalider les réponses mises en cache et répéter les contrôles.

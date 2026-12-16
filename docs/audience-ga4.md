# Mesure d’audience de Smarter Logic Web : GTM → GA4

Le build reste inactif par défaut. Pour le test isolé, utiliser
`NEXT_PUBLIC_ANALYTICS_PROVIDER=gtm NEXT_PUBLIC_GTM_ID=GTM-LOCALTEST` et intercepter le
script Google. Pour le build public, après validation explicite, le seul
conteneur prévu est `GTM-W2M3MCFT`; sa seule destination est `G-6582MTB4FE`.
Ne pas ajouter un script gtag séparé, un iframe GTM, un déclencheur « tous les clics »
ou une autre injection Cloudflare. Ne pas renseigner d’ID sur un aperçu public.
Le build de production définit `NEXT_PUBLIC_GA_ID=G-6582MTB4FE` pour
arrêter l’émission Analytics immédiatement au retrait, avant le rechargement.
Le site ne charge GTM que sur le domaine canonique (ou en test local explicite).

## Espace de travail GTM (sans publication)

- Créer les trois variables de couche de données `slw_page_location`,
  `slw_page_referrer` et `slw_contact_method`. Utiliser le nom exact pour la
  variable et la clé. Ne pas utiliser les variables GTM natives Page URL,
  Referrer, Click URL ou Click Text pour l’envoi à Analytics.
- Balise Google : `G-6582MTB4FE`, déclencheur personnalisé exact
  `slw_analytics_init` qui fournit les variables nettoyées avant initialisation.
  Définir `send_page_view`, `allow_google_signals` et
  `allow_ad_personalization_signals` à `{{slw_disabled}}`, une variable de
  couche de données booléenne valant `false` (pas la chaîne « false »). Le code
  met aussi ces valeurs dans le réglage Google global avant tout chargement :
  le test réseau réel a montré que la configuration du conteneur seule ne suffit pas.
  Ajouter `page_location={{slw_page_location}}`,
  `page_referrer={{slw_page_referrer}}`. Exiger `analytics_storage`
  et vérifier que les modes publicité restent refusés. Les champs d’URL nettoyés
  sont disponibles dès l’événement d’initialisation du conteneur.
- Balise GA4 `page_view`, déclencheur personnalisé exact `slw_page_view`.
  Envoyer `page_location` et `page_referrer` depuis les deux variables nettoyées.
- Balise GA4 `contact_click`, déclencheur personnalisé exact `slw_contact_click`.
  Mêmes champs nettoyés, plus `contact_method={{slw_contact_method}}`
  (`whatsapp` ou `email` uniquement). Exiger `analytics_storage` pour les
  deux événements et vérifier l’ordre (configuration avant événements).
- Le tableau GA4 peut utiliser une dimension personnalisée portée événement
  `contact_method`. Un clic n’est pas un message reçu : ne pas le présenter
  comme une demande confirmée.

## Vérification avant activation

1. Désactiver la mesure améliorée dans le flux GA4 et vérifier Google Signals,
   options publicitaires, destinations, conservation et notice de confidentialité FR/EN.
2. En session vierge : zéro requête Google avant choix, après refus et après
   retrait. Après accord, une page vue par chemin, un événement par clic et
   aucune coordonnée, destination brute, requête d’URL ou fragment. Comparer
   navigateur mobile et ordinateur, FR/EN. Tester les clics par clavier.
3. Vérifier la configuration réelle du conteneur avec Tag Assistant en aperçu
   privé puis le réseau et la destination dans une propriété de test. Ne pas
   confondre le test local du site (script intercepté) avec cette vérification réelle.
4. Revalider après publication et prévoir un retour arrière du build et de la
   version GTM. Ne modifier ni DNS, ni messagerie.

Sources : [Google, consentement de base](https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=fr),
[Google, débogage de Tag Manager](https://support.google.com/tagmanager/answer/6107056?hl=fr),
[CNIL, mesure d’audience](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience).

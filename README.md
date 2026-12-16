# Smarter Logic Web

Vitrine bilingue construite avec Next.js 15.5.31, React 18 et TypeScript. OpenNext adapte l’application à Cloudflare Workers. Les contenus du blog et des newsletters sont préparés depuis Markdown à la compilation.

## Démarrer en local

Utiliser Node 22.18 ou ultérieur et pnpm 10.32.1.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Ouvrir http://localhost:3000 pour travailler sur les pages. Pour vérifier la navigation interactive avec la politique de sécurité réellement servie, utiliser le [guide du Worker local](docs/recette-workers.md).

## Contact et exploitation

Les pages `/contact` et `/en/contact` proposent un lien WhatsApp professionnel. Le Worker ferme les API de soumission. La logique de courriel conservée dans le dépôt est testée séparément avec des données fictives.

- [Guide Cloudflare et vérifications locales](docs/recette-workers.md)
- [Préparation d’une éventuelle bascule d’indexation](docs/deployment/indexation-domaine.md)
- [Contributions](CONTRIBUTING.md) et [licence MIT](LICENSE)

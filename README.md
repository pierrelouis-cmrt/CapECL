# CapECL

Site fait par et pour les étudiants de CapECL regroupant outils et ressources utiles.

## Développement local

À la racine du dépôt, lancer `python3 -m http.server 8123`, puis ouvrir
[le site local](http://127.0.0.1:8123/).

## Build et déploiement

Avec Bash et Node.js 24, exécuter `bash build-worker.sh` dans une copie propre
du dépôt. Le script copie les pages, les ressources et les téléchargements dans
`_site/`. Il ajoute les huit premiers caractères du SHA-256 aux noms de
`styles.css` et `script.js`, puis actualise les références HTML. Les deux polices
sont intégrées à `styles.css`, pour que le premier affichage ait déjà sa mise en
page définitive.

À chaque push sur `main`, [GitHub Actions](.github/workflows/deploy.yml) lance
le build et vérifie l’accueil, la page 404, les fichiers versionnés et le contenu
à publier. Le workflow publie un instantané de `_site/` et `wrangler.jsonc`
sur la branche générée `dist`. Cloudflare Workers Builds surveille cette branche
et exécute `npx wrangler deploy`. Workers Static Assets sert le site.

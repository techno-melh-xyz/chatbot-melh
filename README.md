# Assistant IA – MELH des Loges

Prototype adapté de l’interface de https://chatbot.appedu.tech/ fournie dans l’archive originale. La licence de réutilisation de cette interface et l’autorisation d’utiliser le serveur tiers n’ont pas été établies : obtenir l’accord du responsable avant publication ou utilisation en classe.

## Installation GitHub Pages

Déposer le contenu de l’archive à la racine d’un dépôt (par exemple `chatbot-melh`). Dans Settings → Pages, sélectionner Deploy from a branch, main, / (root). L’application utilise des chemins relatifs et prend en charge les sous-dossiers de GitHub Pages. Aucun build ou GitHub Actions personnalisé n’est nécessaire.

## Configuration

- `api-config.js` : adresse HTTPS du serveur autorisé. Par défaut : https://chatbot.appedu.tech. Aucune clé API n’est incluse ou nécessaire côté navigateur si le serveur autorise cet accès.
- `api.js` : GET /api/config et POST /api/chat directs, mode CORS normal, sans cookies et sans proxy. Le paramètre `search` est toujours false. Les réponses sont lues en SSE par l’interface d’origine.
- `config-reference.json` : ancienne configuration capturée, à titre documentaire uniquement. Les modèles et limites utilisés sont chargés en direct depuis le serveur.
- `assets/` : bundle et CSS d’origine, avec modifications ciblées (interface, aide, routage, appels API). Les mentions de licence existantes sont conservées.
- `diagnostic.html` : diagnostic GET sans génération. Depuis le site publié, ouvrir cette page et lancer le test.

## Limites et sécurité

Le serveur original doit autoriser l’origine du site dans ses en-têtes CORS pour GET /api/config et POST /api/chat (ainsi que la requête OPTIONS de pré-vérification du POST JSON). Aucune autorisation n’a pu être vérifiée en direct : le réseau d’exécution n’a pas résolu le domaine, et l’outil web n’a pas accédé à /api/config. Ne pas contourner les restrictions ; demander au responsable du service d’autoriser le domaine.

La recherche web est désactivée dans l’interface et demandée inactive au serveur (`search: false`). Seul le serveur peut garantir son désarmement effectif. Le panneau « Ce que voit le modèle » et le réglage de recherche sont retirés de l’affichage ; cela ne garantit pas que les données de contexte ne transitent pas dans les réponses réseau. Le prompt système reste géré par le serveur d’origine. Ce projet ne dispose d’aucun accès administrateur au serveur.

Les messages sont transmis au service tiers. Vérifier les conditions d’usage, de traitement des données et les quotas avant emploi pédagogique. Ne transmettre aucune donnée personnelle. L’effacement de la conversation dans l’interface n’implique pas l’effacement d’éventuels journaux serveur.

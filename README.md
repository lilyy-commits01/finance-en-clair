# Finance en clair

Blog éducatif francophone consacré à la finance, à la banque et à l'économie. Le projet est un **travail en cours** : les pages et les trois articles publiés dans ce dépôt constituent une première base, pas une couverture complète des sujets financiers.

## Site en ligne

La version actuellement déployée est disponible sur [finance-en-clair-two.vercel.app]([https://finance-en-clair-two.vercel.app](https://finance-en-clair-1z8k.vercel.app/)). Le contenu du blog reste en cours de développement.

## Consulter le site en local

Ouvrir `index.html` dans un navigateur, ou lancer un serveur statique depuis la racine du projet. Par exemple, avec Python :

```powershell
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Contrôles

Node.js est requis pour lancer le vérificateur de liens et les contrôles de syntaxe JavaScript. Le site lui-même ne nécessite pas Node.js ni de dépendances npm.

```powershell
node scripts\check-site.js
node --check js\main.js
node --check js\articles.js
node --check js\inflation-calculator.js
node --check scripts\check-site.js
```

## Contenu actuel

- `index.html` : accueil responsive
- `articles.html` : catalogue avec recherche et filtres
- `articles/` : trois articles pédagogiques sourcés sur l'inflation, le budget et l'épargne, et la création monétaire
- `categories/` : trois pages thématiques
- `about.html` : mission et principes éditoriaux
- `sources.html` et `SOURCES.md` : politique et registre des références
- `css/style.css` : styles partagés et responsive
- `js/main.js` : navigation mobile
- `js/articles.js` : recherche et filtres du catalogue
- `js/inflation-calculator.js` : calculateur pédagogique intégré à l’article sur l’inflation
- `assets/diagrams/panier-inflation.svg` : diagramme pédagogique original
- `scripts/check-site.js` : contrôle local des pages, liens, ancres et métadonnées
- `QA_REPORT.md` : résultats et limites du dernier audit qualité
- `DEPLOYMENT.md` : guide de configuration GitHub Pages

## À compléter

- Ajouter et relire d'autres articles, avec des références appropriées pour les affirmations factuelles.
- Revoir les informations éditoriales et les besoins des lecteurs au fur et à mesure de l'évolution du blog.
- Décider si le site doit afficher un moyen de contact public.
- Après chaque lot de changements, relancer les contrôles ci-dessus et vérifier le rendu.

Les articles ont un but pédagogique et ne constituent pas des conseils financiers personnalisés. Les exemples simplifiés sont identifiés dans le contenu; consulter les sources citées pour le contexte et les informations actualisées.

## Déploiement

Le projet est un site statique HTML/CSS/JavaScript/SVG. Une version est déjà déployée sur Vercel à l'adresse ci-dessus. Les nouveaux commits mettront le site à jour automatiquement uniquement si le projet Vercel est relié à ce dépôt GitHub. Consulter `DEPLOYMENT.md` pour les détails et l'option GitHub Pages.

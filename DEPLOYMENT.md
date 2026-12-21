# Préparer la publication sur GitHub Pages

Le site est un site statique : HTML, CSS, JavaScript et SVG. Il ne nécessite ni serveur applicatif ni dépendance à installer.

## Publication depuis GitHub

1. Placer les fichiers du site à la racine d’un dépôt GitHub et pousser la branche principale.
2. Dans le dépôt, ouvrir **Settings → Pages**.
3. Choisir **Deploy from a branch**, sélectionner la branche principale et le dossier `/(root)`, puis enregistrer.
4. Attendre la fin du déploiement indiqué par GitHub Pages, puis ouvrir l’URL fournie par GitHub.
5. Vérifier la page d’accueil, la recherche d’articles, les trois catégories, un article, les sources et l’affichage mobile.

L’URL finale dépend du compte et du nom du dépôt ; elle n’est volontairement pas inscrite en dur dans les pages. Les liens internes sont relatifs pour fonctionner avec un site publié à la racine d’un domaine ou dans le sous-chemin d’un projet GitHub Pages.

## Contrôle avant publication

Depuis la racine du dossier, exécuter :

```powershell
node scripts\check-site.js
node --check js\main.js
node --check js\articles.js
```

Le contrôle des fichiers locaux ne vérifie pas la disponibilité future du service GitHub ni les liens externes au fil du temps. Refaire le contrôle après toute modification des pages ou de leurs liens.

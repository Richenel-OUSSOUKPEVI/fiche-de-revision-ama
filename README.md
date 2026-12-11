# PrepMLOps — Plateforme de simulation du test technique d'admission

Application web interactive (React, TypeScript, Tailwind CSS, KaTeX) basée sur les 500 QCM officiels répartis en 7 thèmes.

## Lancer en local

```bash
npm install
npm run dev
```

Tests de fiabilité et build de production :

```bash
npx vitest run
npm run build
```

## Déployer et exécuter depuis GitHub (GitHub Pages)

Un workflow GitHub Actions est déjà configuré dans `.github/workflows/deploy.yml`.

1. Créez un nouveau dépôt sur [GitHub](https://github.com/new) (sans cocher *Initialize with README*).
2. Liez votre dépôt local et poussez la branche `main` :

```bash
git remote add origin https://github.com/<VOTRE_COMPTE>/<VOTRE_DEPOT>.git
git branch -M main
git push -u origin main
```

3. Sur GitHub, ouvrez **Settings → Pages** et sélectionnez **Source : GitHub Actions**.
4. À chaque `git push` sur `main`, le workflow exécute les tests, compile l'application et la publie automatiquement à l'adresse :

`https://<VOTRE_COMPTE>.github.io/<VOTRE_DEPOT>/`

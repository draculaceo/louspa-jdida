# Lou Spa Hammam Massage — El Jadida (https://louspa.ma/)

React + Vite + Tailwind. Deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Repo layout (must stay exactly like this)
```
.github/workflows/deploy.yml
public/ (sitemap.xml, robots.txt, CNAME, assets/images/*.jpeg)
src/ (App.tsx, main.tsx, index.css, components/, config/, utils/)
index.html  package.json  tsconfig.json  vite.config.ts
```
The workflow checks this structure and shows a clear error in the Actions tab if a file is in the wrong place.

## Settings
- Settings → Pages → Source: **GitHub Actions**; Custom domain: **louspa.ma**; Enforce HTTPS: on.
- Business info and texts: `src/config/siteConfig.ts`. If phone/hours/address change, also update the JSON-LD block in `index.html`.

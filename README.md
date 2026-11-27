# Lou Spa Hammam Massage — El Jadida

React + Vite + Tailwind site, ready for GitHub Pages.

## Deploy on GitHub Pages
1. Push this project to a GitHub repo (branch `main`).
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The site appears at
   `https://USERNAME.github.io/REPO-NAME/`.

### Custom domain (e.g. louspa.ma)
Settings → Pages → Custom domain, then add a repository variable
**Settings → Secrets and variables → Actions → Variables → `SITE_URL`** = `https://louspa.ma`
so canonical URLs, sitemap and robots.txt use your domain.

## After going live (Morocco / El Jadida SEO)
- Add the site in **Google Search Console** and submit `/sitemap.xml`.
- Put the website URL on your **Google Business Profile** (Lou Spa Hammam Massage, El Jadida).
- Keep name, address and phone identical everywhere (site, Google Maps, Facebook, Instagram).

## Local
```
npm install
npm run dev
```
Business info (phone, hours, address, texts) is in `src/config/siteConfig.ts`.
If you change them, also update the JSON-LD block in `index.html`.

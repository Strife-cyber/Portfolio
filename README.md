# Djiatsa Dunamis · Portfolio

A static portfolio site: plain HTML, CSS and JavaScript, no build step, same stack as the earlier portfolio.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero, Braidsbook scroll story, Heritage Lens, backend work, services, about, contact |
| `braidsbook.html` | Braidsbook case study |
| `heritage-lens.html` | Heritage Lens case study |
| `404.html` | Not found |

Shared files: `styles/main.css`, `scripts/main.js`, images in `assets/img/`.

## Before you deploy

1. Put your work email in `scripts/main.js` (`const EMAIL = ''`).
2. Add a photo as `assets/img/me.webp` and swap it into the `.portrait` block in `index.html`.
3. Fill the dashed placeholders: a Braidsbook usage number and an AR demo video.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

- **GitHub Pages:** push to a repository, then Settings > Pages > Deploy from branch `main`, folder `/ (root)`. Add a `CNAME` file for a custom domain.
- **Netlify or Vercel:** import the repository, leave the build command empty, publish directory `.`.

## Image credits

Braidsbook screens come from its App Store listing (L.SAHA Technologies). Heritage Lens screens come from the app's design test images.

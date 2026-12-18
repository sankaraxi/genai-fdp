# Deploying

The site is plain static files in `dist/`. Set `site.url` and `site.base` in `site.config.yaml` first. They drive links, the QR code, the sitemap and the preview image.

## GitHub Pages (workflow included)

1. Create a GitHub repository and push this project to the `main` branch.
2. In `site.config.yaml` set:
   - project site (`https://USER.github.io/REPO/`): `site.url: "https://USER.github.io"`, `site.base: "/REPO"`
   - custom domain or `USER.github.io` repo: `site.url: "https://your.domain"`, `site.base: "/"`
3. Repository **Settings > Pages > Source: GitHub Actions**.
4. Push. `.github/workflows/deploy.yml` runs `npm run check`, then `npm run build`, then publishes `dist/`.
5. Open the URL shown in the Actions run. Scan the QR code on the home page to confirm it points there.

Updating content: edit files, commit, push. The site rebuilds in about a minute. A failed check stops the deploy and the log tells you what to fix.

## Netlify

1. Import the repository. `netlify.toml` already sets build command `npm run build` and publish directory `dist`.
2. In `site.config.yaml`: `site.base: "/"` and `site.url: "https://your-site.netlify.app"` (or your domain).
3. Deploy. (You can also drag the `dist/` folder after a local `npm run build`.)

## Any static host

`npm run build`, then upload `dist/`. Search needs the `dist/pagefind/` folder, so upload it too.

## Notes

- `npm run dev` has no search index; use `npm run build && npm run preview`.
- Large PDFs and videos are best hosted elsewhere and linked with `url:`; keep `public/files/` small.
- No cookies, no analytics, no third-party requests on content pages. The feedback page loads the embedded form from its provider.

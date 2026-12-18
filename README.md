# Melika Shirian — academic homepage

A static, responsive, dark academic website. There is no build step, backend, package manager, analytics, or external font dependency.

## Preview

Open `index.html` in a browser. For local HTTP testing, from this directory run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## Publish on GitHub Pages

1. Unzip the package.
2. On Melika's GitHub account, create a public repository named `MelikaShirian12.github.io` (or use her actual username if it differs).
3. Upload the contents of this folder to the repository root, including `index.html`, `assets/`, and `.nojekyll`.
4. In the repository's Settings → Pages, select Deploy from a branch, select `main` and `/ (root)`, then Save.
5. The site should become accessible at https://melikashirian12.github.io/ after GitHub finishes publishing.

For a project repository instead of a user homepage, the same relative URLs will work.

## Content and assets

- Edit the text, publications, and links in `index.html`.
- Visual tokens and responsive styles are in `assets/style.css`.
- The interactive feature-space drawing is conceptual and not experimental data.
- The publication thumbnails are original conceptual illustrations, not reproduced paper figures.
- The supplied portrait has been edited and compressed into two responsive WebP files.
- The supplied CV is included **unchanged** at `assets/docs/Melika_Shirian_CV.pdf`. Before publishing, verify that all CV content may be public, especially references to submitted venues under double-blind review. Replace the PDF with a public version if necessary; keep the same filename to preserve the link.
- Links and publication status have been sourced from the supplied CV. Unaccepted submission venues are not listed on the homepage. Update publication status as papers are accepted.
- The original fonts Cormorant Garamond, IBM Plex Sans, and Caveat are bundled with their SIL Open Font License texts in `assets/fonts/`.

All site assets use relative paths. The site can be hosted on GitHub Pages or another static host.

## Search engine setup

This version includes search-engine and social sharing metadata, JSON-LD research-profile markup,
a canonical URL, sitemap, robots.txt, favicon assets, an Open Graph image, and a custom 404 page.

The SEO base URL is **https://melikashirian12.github.io/**. If the site is deployed under a different
hostname or repository path, update every occurrence of this base URL in `index.html`,
`sitemap.xml`, and `robots.txt`, adjust the 404 link, and update the URL in the social preview image
before publishing. Do not retain a stale canonical URL. See `SEO_SETUP.md` for the post-deployment checklist.

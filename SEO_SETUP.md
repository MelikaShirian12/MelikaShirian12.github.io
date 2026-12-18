# SEO deployment and maintenance

This site is configured as a single-page academic profile at:

**https://melikashirian12.github.io/**

That address is assumed from the GitHub account in the supplied CV. It must match the real public
website address before indexing. The build remains fully static, with no tracking scripts or external
runtime dependencies.

## What's included

- A descriptive, name-first title and natural-language description using actual research interests.
- A self-referencing HTTPS canonical URL, consistent with the sitemap and social metadata.
- A crawlable HTML document with a single main heading, semantic content, descriptions for the
  portrait, and ordinary hyperlinks to publication and profile pages.
- A JSON-LD graph with a WebSite, ProfilePage, Person, ImageObject, and seven ScholarlyArticle
  entities. The profile uses only known external identity links from the supplied CV. Publication
  links and statuses reflect the CV; names of venues currently under review are not included.
  The Civil-Time paper author list is abbreviated as in the homepage/CV.
- Open Graph profile metadata and a custom 1200×630 JPEG sharing image, plus X/Twitter Card metadata.
- A crawlable square favicon in PNG and SVG, with an Apple touch icon.
- `robots.txt` referencing the XML sitemap and allowing crawling.
- A single canonical homepage URL in `sitemap.xml`; fragments are not separate pages.
- A noindex custom 404 page.
- Self-hosted font files, responsive compressed portraits, and no render-blocking third-party
  scripts. The first portrait loads eagerly and has explicit dimensions.

The homepage is not an article landing page, so it deliberately does not pretend to be a scholarly
full-text document or use article-level citation meta tags. Structured data describes the linked
research works; it does not guarantee Google Scholar coverage, a rich result, or a Knowledge Panel.

The CV is publicly linked, supplied unchanged, and omitted from the sitemap. It can still be found
and indexed by search engines because it is a public document. Review the CV for sensitive personal
information and submission venues before publishing. Removing a URL from a sitemap or blocking
crawling is not a guarantee of confidentiality.

## After deploying

1. Confirm that the actual homepage, `/robots.txt`, `/sitemap.xml`, and
   `/assets/images/social-preview.jpg` load over HTTPS without errors.
2. Open [Google Search Console](https://search.google.com/search-console/) and add a URL-prefix
   property for the exact public homepage address. Verify ownership using one of Google's offered
   methods. For HTML-file verification, place the downloaded verification file at the repository root
   (do not create a made-up verification token).
3. Open the **Sitemaps** report, submit `sitemap.xml`, and check that Google processes it without errors.
4. Use **URL Inspection** for the canonical homepage and request indexing once the site is live.
5. Check the [Rich Results Test](https://search.google.com/test/rich-results) and
   [Schema Markup Validator](https://validator.schema.org/) using the deployed URL.
   Google decides which features, if any, are displayed.
6. Review [PageSpeed Insights](https://pagespeed.web.dev/) on the deployed URL, especially mobile
   performance, accessibility, and layout stability. Local font files and image sizes are already
   optimised, but actual Core Web Vitals require a live deployment.
7. Update the Website link on public academic/social profiles you control (e.g. Google Scholar,
   GitHub, LinkedIn, and ORCID if you maintain one). Keep the same name spelling across profiles.
   Genuine academic references and updated paper links are more valuable than artificial backlinks.
8. Optionally add the site to [Bing Webmaster Tools](https://www.bing.com/webmasters/) and submit
   the same sitemap.

Indexing and rankings cannot be guaranteed or activated by a ZIP file. Monitor live performance
in Search Console and keep research information up to date.

## Maintaining the site

- If the publishing address changes, replace the base URL consistently in the HTML canonical,
  JSON-LD IDs/URLs, Open Graph and Twitter image URLs, sitemap and robots.txt. Change the homepage
  link in `404.html` if publishing under a repository subpath. The share image includes the current
  GitHub Pages URL as visible text; update it if the address changes.
- When a paper's status or authors change, update both its visible publication entry and the
  corresponding structured article. Do not list a confidential review venue.
- Add a new canonical URL to the sitemap only if a real, indexable page is created.
- Replace the public CV with a reviewed version using the same path.
- Avoid keyword stuffing, fabricated citations, hidden content, fake reviews, and unsupported
  claims about affiliations and publication status.

## Official guidance

- Google profile page structured data:
  https://developers.google.com/search/docs/appearance/structured-data/profile-page
- Google sitemap guidance:
  https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google supported metadata:
  https://developers.google.com/search/docs/crawling-indexing/special-tags
- Google favicon guidance:
  https://developers.google.com/search/docs/appearance/favicon-in-search
- Schema.org:
  https://schema.org/ProfilePage
  https://schema.org/ScholarlyArticle

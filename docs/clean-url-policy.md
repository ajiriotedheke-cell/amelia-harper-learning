# Clean URL publishing rule

For every new public HTML page:

1. Keep the source file in the repository (for example, `new-page.html`).
2. Set its canonical URL to the clean path (for example, `https://ameliaharperkids.com/new-page`).
3. Add an explicit permanent redirect to `_redirects`: `/new-page.html /new-page 301`.
4. Add only the clean URL to `sitemap.xml`.
5. Link to the clean URL (`/new-page`) from navigation, footer and page content. Do not link internally to the `.html` source URL.
6. Check that the clean URL returns HTTP 200 and the legacy `.html` URL returns HTTP 301 after the Cloudflare Pages deployment.

Cloudflare Pages clean URLs allow extensionless access to HTML pages, but the explicit redirect is still required to consolidate the legacy `.html` address. Directory pages such as `/games/example/` that use `index.html` keep their directory URL and should not be flattened.

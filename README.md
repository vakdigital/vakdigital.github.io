# VAK Digital website

Official English-language publisher website for **VAK Digital**.

- Website: https://vakdigital.github.io
- Repository: https://github.com/vakdigital/vakdigital.github.io
- Public support: vakdigital.support@gmail.com
- Operator: Kiselev Vladimir, an individual publishing as VAK Digital, based in the Russian Federation. The owner has confirmed access to the support mailbox. Country does not select the governing law.
- Hosting target: GitHub Pages

This repository contains only public website files and public website maintenance instructions. It contains no extension implementation, packages, builds, private documentation, or secrets.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. Stop with `Ctrl+C`. Python is only a convenient local server, not a deployment dependency. Any static HTTP server works. Use HTTP rather than opening HTML files directly: internal links start at the website root. The Python server does not automatically use `404.html` for unknown paths; preview that page at `/404.html`.

## Architecture and files

Plain HTML5, shared CSS, and small vanilla JavaScript files. No build, package manager, backend, database, external fonts, analytics, advertising, or remote runtime dependencies.

```text
.nojekyll                           Disable Jekyll processing
index.html                          Publisher homepage and product catalog
404.html                            GitHub Pages custom error page
assets/
  config.js                         Public URL and support configuration
  favicon.svg                       Local vector favicon
  site.css                          Shared layout, design tokens and themes
  site.js                           Theme control and configured contact links
  social.png                        Local 1200 × 630 Open Graph image
  screen-recorder-icon.svg          Original public product branding
  screen-recorder-icon-16.png       Product icon, 16 × 16
  screen-recorder-icon-32.png       Product icon, 32 × 32
  screen-recorder-icon-48.png       Product icon, 48 × 48
  screen-recorder-icon-128.png      Store-size icon, transparent padding
  screen-recorder-interface.png     Actual interface, clean test profile
  screen-recorder-store-1280x800.png Store artwork containing that real capture
  theme.js                          Early saved-theme initialization
screen-recorder/
  index.html                        Product page, Coming Soon
  store-listing.md                   User-facing pre-release store copy
  privacy/index.html                Policy candidate based on reviewed behavior
  terms/index.html                  Preliminary terms, not effective
  support/index.html                Email support and FAQ
  welcome/index.html                Guide based on current controls; pre-release
robots.txt                          Crawl instructions and sitemap URL
sitemap.xml                         Indexable public pages
README.md                           This guide
```

All pages contain the same static header and footer. Navigation, support links, content, and native FAQ disclosure widgets work without JavaScript. Theme defaults to the system preference; JavaScript enables a two-theme switch and saves the explicit choice in this website’s local storage (`vak-theme`). No website script sends network requests. Hosting requests and user-initiated support email are separate from extension data practices.

The capture artwork is a CSS illustration, not a screenshot or a representation of verified extension controls. `social.png` contains original text and was rendered with a locally installed font; users download no font files.

## Editing and adding products

- Design tokens and responsive rules are in `assets/site.css`.
- Public contact information and the canonical site origin are recorded in `assets/config.js`. HTML keeps real fallback values for accessibility, SEO and operation without JavaScript. **Update both the configuration and all matching static values** when changing contact details or the origin. Search the repository for the old value and verify consistency. The config intentionally does not rewrite canonical or Open Graph metadata at runtime.
- Each page has its own title, description, canonical URL and Open Graph metadata.
- Add a new product as a new directory with `index.html`, following the existing page shell. Add its card to the homepage, navigation as appropriate, and its indexable URLs to `sitemap.xml`. No product router or build tool is needed.
- Keep shared header/footer markup consistent across all seven HTML files when editing it.
- `chromeWebStoreUrl` is deliberately `null`. After publication, set the verified URL and replace the product page’s status element with an actual install link; edit the availability statements and FAQ together. Setting the config alone does not turn on installation.
- The footer’s 2026 copyright year is static; review it when needed.

## Release status and privacy

The product is not yet available. The website retains **Coming Soon**. The first-release feature list has been checked against the current implementation; this is not a claim that full media or platform acceptance has passed. No installation URL, reviews, ratings, user counts, or achievements are fabricated.

The publisher has confirmed the individual operator **Kiselev Vladimir**, country **Russian Federation**, and access to **vakdigital.support@gmail.com**. The publisher has also approved this support process: use messages to respond and investigate, accept deletion requests by email, and delete closed conversations and attachments from the support mailbox within 90 days of closure, except where retention is required by law. This is a manual operational commitment, not an automated website feature. Mail providers may retain their own service information under their policies.

Privacy now describes the reviewed local recording behavior, preview before Start, active capture while paused, whole-source area-selection snapshots, whole-source audio in area mode, local metadata/preferences/diagnostics, actual browser permissions, downloads, replacement, hosting, and voluntary email. Terms and Welcome have been updated to match the current controls and formats. Only user-facing conclusions were authored here; no private source, internal documentation, tests, builds, or backlog were copied into this repository.

Privacy and terms remain visible pre-release drafts, explicitly not effective. Both have `noindex, follow`, and are omitted from the sitemap. The welcome page is also `noindex` and omitted until release instructions are accepted. `noindex` is an indexing instruction, **not access protection**. Set an actual effective date and verify the hosted policy URL before using it for a Chrome Web Store submission.

Remaining finalization points:

1. Review the documents against applicable operator/market requirements, including any additional mandatory operator disclosures, privacy-request procedures, consumer rights, and the provisions explicitly marked for legal review in Terms. The website does not certify legal compliance.
2. Verify actual release behavior in Chrome, including audio, capture boundaries, pause, active-video limit, storage/deletion, and export. Static review and short browser checks do not replace full media or platform acceptance.
3. Set the effective date when publishing the final policy/terms; remove draft notices and `noindex` only for documents ready to take effect. Verify their HTTPS URLs and the consistency of store privacy declarations.
4. Check that the actual support process follows the agreed deletion period. Mailbox ownership is owner-confirmed; website tooling does not test email delivery or manage Gmail messages.
5. Recheck all privacy disclosures before any future change in extension data handling. No future analytics, accounts, remote services, pricing or dates are promised by this website.

The original product icon files in `assets/` are public branding assets. The 128px icon includes transparent padding around a 96px mark; smaller sizes are also supplied. They do not automatically modify the separate extension package. The public store description in `screen-recorder/store-listing.md` contains only user-facing copy; it does not assert release acceptance or public URL availability. `assets/screen-recorder-interface.png` is a real capture of the extension in a clean browser profile, not an invented interface. `assets/screen-recorder-store-1280x800.png` places that unchanged capture in an original store layout. Neither contains user recordings or private content.

## Legal and technical limitations

- Terms require professional legal review before taking effect: operator identity, license, acceptance, eligibility/minors, recording consent, intellectual property, consumer rights, warranty language, liability, termination, update notices, governing law, and dispute resolution. The operator is an individual; no legal entity or governing-law choice has been invented.
- The site cannot establish extension compliance. Local processing has been checked against the current implementation; it still handles user-selected content and must be disclosed. Do not equate local processing with no personal-data handling or claim a full network/security audit from static review.
- The implementation includes WebM and local MP4 conversion, subject to codec support. The controls, local storage and configured 720p/1080p/30-minute limits have been reviewed. Real audio compatibility, actual long-session timing, output quality, deletion behavior and release browser/OS support still require acceptance before launch.
- `mailto:` uses the visitor’s configured email client. There is no contact form, ticket store, automatic acknowledgement, or guaranteed response time. The visible address can be copied if no client is configured. Do not solicit recordings or sensitive diagnostic material by default.
- GitHub Pages serves static files; it provides no authentication or server-side processing for this site. No paid infrastructure is required by this implementation.
- Root-relative links target the publisher site at `/`. Hosting under a repository subpath would require adjusting paths. Moving to a custom domain at its root preserves internal links.
- Shared HTML is intentionally duplicated to keep navigation and metadata usable without JavaScript; maintain it consistently. No service worker, analytics, cookies, or extension source is included. Only the optional theme preference is stored by website JavaScript.
- Automated layout checks do not replace testing with assistive technology or real devices. Email delivery and an unreleased extension’s behavior cannot be validated from this website.

## Publish through GitHub Pages (manual, after authorization)

Publishing this repository may deploy the site. Obtain the repository owner’s authorization before a push or Pages setting change. The owner authorized initial website publication on December 12, 2026; this does not authorize publication of the separate extension or changing other repositories.

1. Review the content and draft notices. Resolve the privacy, legal, and onboarding items before relying on those documents for launch.
2. After authorization, commit the reviewed website files and push to the intended publishing branch (currently `main`). If Pages is already connected to that branch, the push itself may deploy the site.
3. In `vakdigital/vakdigital.github.io`, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. `.nojekyll` allows direct static-file serving. No npm or custom workflow is required.
5. Wait for the Pages deployment to succeed. Verify https://vakdigital.github.io, all page paths, HTTPS, assets, mail links, metadata and the custom 404 at an unknown URL.
6. Do not replace the draft notices or add privacy/terms/welcome to the sitemap until approved content is ready. Remove their `noindex` tags when appropriate; keep the 404 `noindex`.

GitHub instructions: [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Extension policy reference: [Chrome Web Store user data policy FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq). These references do not establish this extension’s compliance.

## Moving to a custom domain

After separate authorization and with control of the domain, configure DNS and GitHub Pages’ custom domain following [GitHub’s custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site). Add `CNAME` only for the actual domain. Replace `https://vakdigital.github.io` in `assets/config.js`, every HTML canonical/Open Graph URL, visible website address, `robots.txt`, and `sitemap.xml`; update the website address shown in `assets/social.png` too. Keep HTTPS enabled, then retest links and redirects. A custom domain may have its own registration cost; it is optional.

## Verification of the prepared site

Checked locally in installed headless Chrome on 2026-12-12:

- After the document updates, seven HTML pages × five viewport widths (320, 375, 768, 1024, 1440 px) × light/dark themes: 70 layout cases, no horizontal overflow.
- Internal file and fragment links resolved; all seven pages returned HTTP 200 on the local server.
- Seven unique titles and descriptions; local Open Graph image and favicon present.
- Theme switching, persistence across reloads/pages, system dark theme and blocked local storage worked.
- Main content/navigation and native FAQ worked with JavaScript disabled; keyboard focus reached the skip link.
- No JavaScript errors or third-party requests were observed during normal page navigation. Email links were inspected without sending messages.
- Website changes reviewed for secrets, external integrations and unintended extension artifacts; none found. Subsequent extension review was performed in its separate private project; no private implementation or test artifacts are included here.
- JavaScript syntax and `git diff --check` passed before the initial authorized website publication.

Browser automation and raw test reports are temporary verification artifacts, not website runtime dependencies. The explicitly listed product artwork and clean interface screenshot are intentional public assets. No extension tests or extension artifacts are included. Real-device, screen-reader, production GitHub Pages routing, and actual email delivery remain outside this local verification.

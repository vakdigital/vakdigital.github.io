# VAK Digital

Official publisher website, hosted on GitHub Pages.

- Website: [vakdigital.github.io](https://vakdigital.github.io)
- Support: [vakdigital.support@gmail.com](mailto:vakdigital.support@gmail.com)

Static HTML, CSS and vanilla JavaScript. No build step, backend or external runtime dependencies.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. Stop with `Ctrl+C`.

## Maintenance

- `index.html` is the publisher homepage; `screen-recorder/` contains the product, privacy, terms, support and welcome pages.
- Shared styles, scripts and images are in `assets/`. Keep shared headers and footers consistent across HTML pages.
- When changing the domain or contact details, update `assets/config.js` and matching HTML, metadata, `robots.txt` and `sitemap.xml`.
- GitHub Pages publishes from `main`, `/(root)`. A push can deploy the site; publish only authorized changes.
- Screen Recorder is Coming Soon. Privacy Policy is effective December 18, 2026. Terms remain a draft; `noindex` does not make them private.

This public repository is for website content only. Keep extension source, builds, tests, internal documentation and secrets in the separate private project.

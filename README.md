# Ponte China–Brasil website

A plain HTML/CSS/JS site. Nothing to install or build: open `index.html` to view it.

## Things to edit

| What | Where |
|---|---|
| Email, WhatsApp, WeChat | top of `site.js` (an empty email is hidden) |
| Photo on the About page | replace `assets/photo.jpg` (portrait shape, 4:5) |
| Portuguese text | `index.html` and `about.html` |
| Chinese and English text | `translations.js` |
| Colors | top of `style.css` |

If you change the WhatsApp number, WeChat ID or email, also change them in both HTML files; those copies show when JavaScript is off.

Link straight to a language with `?lang=pt`, `?lang=zh` or `?lang=en`.

## Publish free on GitHub Pages

1. Create a public repository on GitHub named `pontechinabrasil.github.io`.
2. Upload everything in this folder, keeping `index.html` at the top level.
3. In the repository, open Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`, and save.
4. After a minute or so the site is at `https://pontechinabrasil.github.io/`.

The link preview in `index.html` (`og:url` and `og:image`) uses `https://pontechinabrasil.github.io/`. Change both if the address changes.

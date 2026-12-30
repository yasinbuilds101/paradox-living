# Paradox Living — Website

A complete, static website for **Paradox Living** (paradoxliving.com.au) — the Brisbane-based art
psychotherapy, creative workshop and publishing practice of Giovanna Fera.

- **No build step. No backend. No dependencies.** Pure HTML + CSS + JS.
- All fonts are self-hosted (`fonts/`). All images are local and optimized (`assets/`).
- Deployable as-is to **cPanel, GitHub Pages, Netlify, Cloudflare Pages** or any static host.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Homepage — services, exhibition strip, books, about teaser, enquiry form |
| `art-psychotherapy.html` | Art psychotherapy for adults (journey, price, next steps) |
| `children.html` | Art psychotherapy for children (separate parent journey) |
| `workshops.html` | Fairy & Superhero Academy workshops + workplace/school programs |
| `gallery.html` | "Story & Art: Take Time for Mental Health" exhibition catalogue (lightbox) |
| `books.html` | The eleven books — adults (Amazon links) + children's series |
| `about.html` | Giovanna Fera's story and the Paradox Living philosophy |
| `blog.html` + `blog/*.html` | Blog index and six full posts |
| `contact.html` | Enquiry form, booking facts, what happens next |
| `404.html` | Not-found page |

## The enquiry form (how it works — and how to change it)

The forms on `contact.html` and `index.html` build a structured message and open the visitor's
email client addressed to **info@paradoxliving.com.au** (a `mailto:` submission). This works on
every host with zero configuration, and the address lives in one place — `js/main.js`
(`var to = 'info@…'`).

**To switch to a real form service later** (e.g. Formspree, Netlify Forms, Wix Forms):

1. Open `js/main.js`, find the `initForm` function.
2. Replace the `mailto:` construction with a `fetch()` POST to your endpoint.
3. Keep the `data-mailto` attributes or rename them — the wiring stays the same.

## Deploy

### cPanel (any shared host)
1. Upload the contents of this folder (not the folder itself) into `public_html/`.
2. Ensure `.htaccess` came along (it sets caching, compression and the 404 page).
3. Visit your domain — done.

### GitHub Pages
1. Create a repo, push the contents of this folder to the `main` branch.
2. Settings → Pages → Deploy from branch → `main` / root.

### Netlify
1. Drag-and-drop the folder into app.netlify.com — no build command, publish directory `.`.
2. (Optional) a `netlify.toml` is included.

### Cloudflare Pages
1. Pages → Create project → Direct upload → drop the folder.

## After launch (checklist)

- [ ] Update `sitemap.xml`, the `canonical` and `og:url` tags if the domain changes from `www.paradoxliving.com.au`.
- [ ] Consider submitting `sitemap.xml` to Google Search Console.
- [ ] Replace the `mailto:` form with a form service if you want submissions collected in an inbox tool.

## Design system (for future edits)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#17201f` | page ground (deep charcoal-green, from the logo's black) |
| `--paper` | `#f4efe6` | light sections (the logo's cream stucco) |
| `--accent` | `#3fae9c` | buttons, links, active states (the bird crest turquoise) |
| `--field-teal` / `--field-rust` | `#123f38` / `#7c3527` | flat section colours (sampled from the artworks) |
| Display font | Fraunces (self-hosted) | headlines |
| Text font | Spectral (self-hosted) | body copy |

Layout follows an editorial "printed annual" grammar: a 42% column axis, catalogue-style captions
(title · medium · dimensions · theme) beneath artworks, and flat colour fields between sections.

## Credits

All content, artwork, photography, book covers and text come from the existing Paradox Living
website (www.paradoxliving.com.au) — including the service descriptions, prices, session details,
book synopses, blog posts and the "Story & Art: Take Time for Mental Health" exhibition data.
The logo is the original Paradox Living logo, unmodified.

© Paradox Living — Giovanna Fera. Paddington, Brisbane QLD.

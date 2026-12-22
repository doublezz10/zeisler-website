# Zach Zeisler: personal website

The academic website of **Zach Zeisler, PhD**, a systems neuroscientist studying how cognitive and limbic inputs shape the neural activity that generates movement. Served at [zachzeisler.com](https://zachzeisler.com/) by GitHub Pages.

Primary audience: neuroscience colleagues, collaborators, students, and reviewers.

## Pages

| File | Contents |
|---|---|
| `index.html` | Name, appointment and research statement; About; Research; Selected work; Experience; Recognition; Contact |
| `publications.html` | All publications, newest first, with a one-line summary and DOI / PubMed links |
| `talks.html` | Selected talks and posters |
| `cv.html` | Web CV. Prints cleanly to paper or PDF; the authoritative CV is `Zeisler CV.pdf` |

## Design: "Offprint"

The site is set like a typeset paper, not a marketing page.

- **Layout.** A reading column with hanging headings or dates on the left and images or links on the right. At 64rem the homepage navigation moves above the profile and reference links move below their citations. At 46rem the section headings move above the text. See [DESIGN.md](DESIGN.md) for the layout and type scale.
- **Type.** STIX Two Text for headings and prose. Libre Franklin for navigation, dates, captions and summaries. Both are self-hosted from `assets/fonts/` (SIL OFL 1.1, licences alongside), so the site makes no third-party requests.
- **Colour.** Near-white paper, near-black ink, and one link blue (`#2a5599`) taken from the cluster dividers in the 2023 *Neuron* figure and darkened to pass contrast. Light only.
- **Figures.** Shown at column width; each links to its full-size image. White in a figure multiplies into the page, so plots sit on the paper without a box.
- **Motion and scripts.** None. `site.js` only keeps the footer year current; every page is complete without it.

Things deliberately left out: section numbers, kickers above headings, monospace labels, scroll-triggered reveals, progress bars, call-to-action buttons, decorative gradients.

All tokens (colours, type sizes, column widths) are custom properties at the top of `style.css`.

## Copy

`COPY_DECK.md` is the record of approved wording, with a dated addendum for each later pass. House style: no em dashes; sentence case; calibrated claims. Unpublished study design stays off the site (see the disclosure rule in the October 2026 addendum).

## Updating

- Edit the HTML directly. Keep the four navigation links in sync across pages. The homepage puts the profile in the header and the social links in Contact. The other pages link home from the name and put the social links in the footer.
- After changing `style.css` or `site.js`, bump the `?v=` number on its `<link>` / `<script>` tag in all four files.
- For new figures, add the original to `assets/`, run `./make_images.sh` to produce the AVIF/WebP variants in `assets/gen/`, and copy a matching `.plate` link. Publication figures follow the DOI and PubMed links in the article grid.
- New CV: replace `Zeisler CV.pdf` and update the "Updated" line in `cv.html`.

## Deployment

Push to `main`; GitHub Pages deploys from the repository root. The custom domain is set in `CNAME`. Every file is published unless `_config.yml` excludes it, so add new working documents to that list.

## File structure

```
/
├── index.html, publications.html, talks.html, cv.html
├── style.css              # All styles
├── site.js                # Footer year only
├── assets/
│   ├── fonts/             # Self-hosted fonts and their licences
│   ├── gen/               # Generated AVIF/WebP image variants
│   └── …                  # Original images
├── make_images.sh         # Regenerates assets/gen
├── Zeisler CV.pdf         # Downloadable CV
├── COPY_DECK.md           # Approved copy and change record
├── DESIGN.md              # Layout, type and color reference
├── AGENTS.md              # Instructions for coding agents
├── CNAME, _config.yml     # GitHub Pages
└── README.md
```

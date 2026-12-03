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

- **Layout.** Three columns: a hanging label on the left (section name, or the date on list pages), one text column of about 73 characters, and a right margin for links and pictures. Below 820px the columns stack.
- **Type.** STIX Two Text for everything that is read; it is the typeface scientific publishers built for their journals. Libre Franklin for labels, dates and captions. Both are self-hosted from `assets/fonts/` (SIL OFL 1.1, licences alongside), so the site makes no third-party requests.
- **Colour.** Near-white paper, near-black ink, and one link blue (`#2a5599`) taken from the cluster dividers in the 2023 *Neuron* figure and darkened to pass contrast. Light only.
- **Figures.** Shown at column width; each links to its full-size image. White in a figure multiplies into the page, so plots sit on the paper without a box.
- **Motion and scripts.** None. `site.js` only keeps the footer year current; every page is complete without it.

Things deliberately left out: section numbers, kickers above headings, monospace labels, scroll-triggered reveals, progress bars, call-to-action buttons, decorative gradients.

All tokens (colours, type sizes, column widths) are custom properties at the top of `style.css`.

## Copy

`COPY_DECK.md` is the record of approved wording, with a dated addendum for each later pass. House style: no em dashes; sentence case; calibrated claims. Unpublished study design stays off the site (see the disclosure rule in the October 2026 addendum).

## Updating

- Edit the HTML directly. The header, navigation and footer are repeated in each of the four files, so change them in all four.
- After changing `style.css` or `site.js`, bump the `?v=` number on its `<link>` / `<script>` tag in all four files.
- New figures: add the original to `assets/`, run `./make_images.sh` to produce the AVIF/WebP variants in `assets/gen/`, and copy an existing `<a class="plate">` block.
- New CV: replace `Zeisler CV.pdf` and update the "Updated" line in `cv.html`.

## Deployment

Push to `main`; GitHub Pages deploys from the repository root. The custom domain is set in `CNAME`.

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
├── CNAME, _config.yml     # GitHub Pages
└── README.md
```

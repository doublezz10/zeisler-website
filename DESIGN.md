# Offprint

Zach Zeisler’s academic profile helps neuroscientists, students and reviewers
identify his current work, read a paper and get in touch. The direction is
personal, scholarly and quiet. Keep the lab portrait close to the appointment,
use the typography of journal offprints and reserve color for links and focus.

## Layout

The margins do the indexing. On the homepage, the navigation sits above the
section labels in the left margin. The name starts the reading column and the
portrait sits in the right margin. Inside the site the name links home.
Publication years and presentation dates hang beside their entries.

Keep all four navigation links visible. Move them above the profile when the
margin gets tight. On phones the appointment shares a row with the portrait,
then the statement and the rest of the page use the full measure.

## Type and spacing

Self-hosted STIX Two Text sets names, headings and prose. Libre Franklin sets
navigation, affiliations, dates, links and captions. Both use the SIL Open
Font License. The editorial scale grows by about 1.25 from a 19px body,
rounded for the two fonts. The sizes below assume a 16px root.

| Role | Size | Weight |
| --- | --- | --- |
| Name and page title | 26–50px, fluid | 600 |
| Section and research statement | 20–25px | 600 and 400 |
| Publication and presentation headings | 19–22px | 600 |
| Prose and citations | 17–19px | 400 |
| Navigation, dates and summaries | 14–16px | 400–600 |
| Captions | 13px | 400 |

Use a 4px spacing unit. Keep metadata close to its entry and leave more room
between entries than between paragraphs. Limit long prose to about 40rem.
Use square edges, thin section rules and no shadows.

## Light palette

The CSS custom properties in `style.css` use the sRGB equivalents below. The
blue comes from the cluster dividers in the 2023 *Neuron* figure, darkened
for use on paper. The page and its images share one surface.

| Property | OKLCH | sRGB |
| --- | --- | --- |
| `--paper` | 99.08% 0.0013 106.4 | #fcfcfb |
| `--ink` | 25.31% 0.0204 236.6 | #19242b |
| `--ink-2` | 42.01% 0.0217 253.5 | #454e59 |
| `--ink-3` | 51.26% 0.0247 252.7 | #5d6875 |
| `--rule` | 88.16% 0.0077 228.9 | #d3d9dc |
| `--link` | 45.57% 0.1210 259.3 | #2a5599 |
| `--link-active` | 35.67% 0.0991 258.0 | #173b6f |
| `--selection` | 91.18% 0.0295 257.8 | #d6e3f6 |

## Interaction and imagery

Use descriptive text links with underlines, a visible focus outline and
room to tap. Mark the current page in the navigation. Keep all content
usable without scripts. Only smooth in-page scrolling when the reader
allows motion. Use the original lab photos, figures and posters. Keep
scientific images uncropped and link directly to the full-size files.

## Review history

**12 December 2026.** The responsive revision removes the repeated name and
homepage footer links. The profile keeps its left margin for navigation on
desktop and groups the portrait with the appointment on phones. At large
text sizes the portrait moves above the name.

The layout review covered all four pages in Chromium and WebKit from 320px
to 2560px. It caught a split CV heading and a stranded line in print. Both
were fixed. Keyboard navigation, touch navigation without scripts, and PDF
downloads passed in both engines. Automated accessibility checks found no
violations at 320px, 768px and 1440px.

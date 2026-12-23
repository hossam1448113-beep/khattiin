# Khattiin site assets

## Naskh posters — present (29/29)

Copied 2026-12-23 from `~/workspace/your_files/khattiin-naskh/*-naskh-poster.png`
(1080×1080 PNG, dark-green letter on white, dashed baseline, gold ١ badge)
into `assets/naskh/` named by slug:

`alif ba ta tha jeem haa kha dal dhal ra zay seen sheen sad dad tah zah
ayn ghayn fa qaf kaf lam meem noon ha waw ya lam-alif` — as `<slug>.png`.

Note: `haa` = ح, `ha` = ه (matching `data.js` slugs).
The same posters also exist in that folder as `<slug>-naskh-poster.png`
(the naming `app.js` currently references) plus `_all-naskh-posters.png`
(2700×3240 contact sheet). Keep one naming scheme before publishing to
avoid ~1 MB of duplicates.
Source videos: 29 × `<slug>-naskh.mp4` (1080×1080 H.264) in
`~/workspace/your_files/khattiin-naskh/`, not copied here.

## Ruqaa assets — MISSING

`assets/ruqaa/` is empty. Missing, for all 29 slugs above:

- [ ] 29 Ruqaa posters (`assets/ruqaa/<slug>.png`, 1080×1080 to match Naskh)
- [ ] 29 Ruqaa videos (`<slug>-ruqaa.mp4`) — only samples exist:
  `ba-ruqaa.mp4`, `ba-ruqaa-v2.mp4`, `ayn-ruqaa.mp4`, `ayn-ruqaa-v2.mp4`
  in `~/workspace/your_files/khattiin-samples/` (no posters for them)

Available Ruqaa source material to produce them from:

- `~/workspace/khattiin/letters-src/rq/` — 19 base-shape images, 1600×1600 PNG:
  alif, ba, jeem, dal, ra, seen, sad, tah, ayn, fa, qaf, kaf, lam, meem,
  noon, ha (ه), waw, ya, lam-alif.
  No separate source image for the 10 dotted variants (ta, tha, haa ح, kha,
  dhal, zay, sheen, dad, zah, ghayn) — same gap as in `letters-src/nk/`;
  in the Naskh set these were derived from the base shape + dots.
- `~/workspace/khattiin/reference/ruqaa/p-01.png … p-28.png` — Alkhattat
  Ruqaa booklet page panels (authoritative stroke order/arrows), plus
  `reference/ruqaa-contact.png`.

Until Ruqaa posters exist, the site should hide/disable the Ruqaa image
(as `app.js` already does on image error) rather than show Naskh shapes
labelled as Ruqaa.

## Arabic fonts available on this machine

System fonts with Arabic coverage (`fc-list :lang=ar`, 55 files):

- **Noto Naskh Arabic** — Regular, Medium, SemiBold, Bold
  (`/usr/share/fonts/truetype/noto/NotoNaskhArabic-*.ttf`) — best local
  match for Naskh letterforms/UI text.
- **Noto Kufi Arabic** — Thin → Black, 9 weights — good for headings.
- **Noto Sans Arabic** — full weight/width range — good for UI/body.
- Noto Nastaliq Urdu (Regular/Bold) and DejaVu Sans also cover Arabic,
  but are not suitable styles for this site.
- **No Ruqaa font is installed**, and no Amiri/Cairo/Tajawal. For the
  published site, either embed Noto Naskh Arabic + Noto Kufi Arabic
  (subset woff2) for offline use, or load them from Google Fonts;
  Ruqaa letterforms should come from the poster/video assets, not a font.

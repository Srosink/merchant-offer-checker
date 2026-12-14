# 03_near-me/CONTEXT.md: the "Offers here" page

The page lives in `docs/index.html`, not in this folder, because GitHub Pages only serves from the repo root or `/docs`. This folder holds its contract only.

## Inputs
- `docs/index.html`: the page.
- `_ref/offer-schema.md`: place matching rule.
- `_ref/links.md`: tracker address (also the page's `DEFAULT_TRACKER`).

## Process
1. On open, ask the browser for location (needs HTTPS, which GitHub Pages gives).
2. Ask OpenStreetMap Overpass for named shops and amenities within 75 m (Search wider doubles to 400 m max).
3. List them by distance; places whose name matches a merchant with an offer go first, marked "Offer". The merchant list arrives once via `?m=name1,name2` from the tracker and is kept in localStorage.
4. Tapping a place opens the tracker at `#place-name`.

## Output
- The live page at the Offers here address in `_ref/links.md`.

## Check
- On iPhone Safari, in or next to a store: the store appears in the top 5 and tapping it opens the tracker filtered to it.
- With location denied, the page explains how to turn it on and the "type a store" box still works.

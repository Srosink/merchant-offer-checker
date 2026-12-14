# 02_track/CONTEXT.md: the tracker page

## Inputs
- `02_track/tracker.html`: source of the live tracker.
- `_ref/offer-schema.md`: record fields.
- `_ref/links.md`: the tracker's live address and the Offers here address.

## Process
1. Edit `tracker.html`. It runs as a Claude artifact: data in the artifact's private db (`data/users/<id>`), Claude parsing through the `sample` capability. Artifacts can't use location or fetch other sites.
2. Publish: only Claude can, by republishing the artifact (slug `88f2855f-8df6-47c7-8b62-03d466fe641c`) from this file.

## Output
- The live tracker at the address in `_ref/links.md`. Opening it with `#store-name` shows only that store's offers (used by `docs/index.html`).

## Check
- Script passes `node --check` after extracting the last `<script>`.
- After publishing: pasting a bank page finds offers; an expired test offer disappears on reload; `#starbucks` filters to Starbucks.

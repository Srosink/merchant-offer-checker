# AGENTS.md: entry point for Card offers

Where you are: a free, self-built system for credit card merchant offers (Amex, Chase, Citi, BofA, Wells Fargo, US Bank). Read [CONTEXT.md](CONTEXT.md) first for how the parts fit.

## Where things live

| Folder | Job |
|---|---|
| `01_add-offers/` | Chrome extension (and bookmarklet fallback) that adds every offer on each bank's offers page |
| `02_track/` | Source of the Card offers tracker page (hosted as a Claude artifact) |
| `03_near-me/` | Contract for the "Offers here" location page |
| `docs/` | The live GitHub Pages site (the "Offers here" page itself) |
| `_ref/` | Fixed rules: privacy, offer record shape, bank button wording |
| `_tools/` | Build scripts |
| [README.md](README.md) | Setup guide for the person who uses this |

## Go here for task X

- A bank's add button isn't clicked, or a bank's page moved → `01_add-offers/CONTEXT.md`, then `_ref/bank-buttons.md`
- Change the tracker page (fields, look, parsing) → `02_track/CONTEXT.md`
- Location page finds the wrong places → `03_near-me/CONTEXT.md`
- Change what an offer record holds → `_ref/offer-schema.md` (then 02 and 03)
- Anything touching logins, bank data or Amex → `_ref/privacy-rules.md` first

# privacy-rules.md: what must never happen

1. Never store, ask for, or transmit bank usernames, passwords or codes. Automation runs only in the owner's own signed-in browser tab, only when they click.
2. Never commit offer records, card names, statements or screenshots. This repo is public.
3. The location page sends coordinates only to OpenStreetMap's Overpass API to look up place names. Nothing else leaves the phone.
4. Click slowly (about 1 to 2 seconds apart) and never run on a schedule. A person starts every run.
5. Amex: included by the owner's choice (2026-12-14). Its Nov 2026 digital terms ban automated tools and allow account restrictions. Set `SKIP_AMEX = true` in `01_add-offers/add-all-offers.js` to turn it off.

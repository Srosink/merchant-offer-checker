# CONTEXT.md: how the system works

## Purpose
Find card offers fast, add new ones weekly, keep track of what's added and used, drop expired ones, and show the offers for the place you're standing in. Free, no paid apps.

## The weekly loop
1. **Add** (computer, Sundays 10 AM Eastern, Google Calendar reminder "Add new card offers"): in Chrome, signed in to each bank, run the Card offers helper extension (`01_add-offers/`). It visits every bank's offers page and adds all offers. Click "Copy all for tracker".
2. **Track** (any device): paste into the tracker (`02_track/`). Claude reads the paste into offer records. Expired offers delete themselves on open. Mark offers used.
3. **Use** (iPhone, in a store): open "Offers here" (`docs/`, spec in `03_near-me/`). It finds the place you're at and opens the tracker filtered to it.

## Where data lives
- Offer records: the tracker's private Claude database, one per person. Never in this repo.
- The "Offers here" page keeps only the tracker link and a list of merchant names on the phone (localStorage).
- This repo is public (GitHub Pages needs that on a free plan), so it holds code and docs only. See `_ref/privacy-rules.md`.

## Decisions
- Paid apps (CardPointers, MaxRewards) were declined in favor of a free build (2026-12-14).
- Amex is included in the add-all bookmark by the owner's choice, despite Amex's Nov 2026 terms against automated tools (2026-12-14).
- A Chrome extension replaced the bookmarklet as the main adder (2026-12-14); it reminds weekly but never starts a run by itself.
- The location page is on GitHub Pages because Claude artifact pages can't read location.

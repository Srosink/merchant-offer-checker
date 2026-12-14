# Card offers: setup guide

Free tools for credit card merchant offers. About 10 minutes to set up. For how it fits together, see [CONTEXT.md](CONTEXT.md).

## 1. Tracker page
Open your Card offers tracker (link in [_ref/links.md](_ref/links.md)) on your computer and iPhone. On iPhone: Share > Add to Home Screen.
The first time you tap "Read offers", allow it to use Claude (that's what reads the pasted text).

## 2. Add-all bookmark (computer)
1. Show the bookmarks bar (Chrome: Cmd/Ctrl+Shift+B).
2. Right-click the bar > Add page. Name it `Add all offers`.
3. For the URL, paste the whole contents of [01_add-offers/bookmarklet.txt](01_add-offers/bookmarklet.txt) (starts with `javascript:`). Save.

Weekly (Google Calendar reminds you Sundays 10 AM Eastern):
1. Sign in to a bank and open its offers page (Amex Offers, Chase Offers, Citi Merchant Offers, BofA BankAmeriDeals, Wells Fargo Deals, U.S. Bank Real-Time Deals).
2. Click `Add all offers`. A small box shows progress; click Stop anytime.
3. Click "Copy for tracker", open the tracker, tap Paste offers, pick the bank, Read offers, Save checked.

Amex's terms ban automated tools, so it could restrict your account if it notices. Run it on Amex no more than once a week. If a bank says "No add buttons found", note the exact button text in [_ref/bank-buttons.md](_ref/bank-buttons.md) and ask Claude to update the bookmark.

## 3. "Offers here" on iPhone
1. Open the Offers here page (link in [_ref/links.md](_ref/links.md)) in Safari and allow location.
2. Share > Add to Home Screen.
3. In the tracker, tap "Send store list to Offers here" once after each weekly paste, so places with offers are highlighted.

In a store: tap Offers here, tap the place you're at, and the tracker opens showing its offers.
If location is blocked: Settings > Privacy & Security > Location Services > Safari Websites > While Using.

## 4. Pop-up alerts when you arrive (optional)
For stores you visit often: Reminders > New Reminder ("Chase: $10 back at Starbucks") > (i) > Location > the store's address > Arriving. Delete it once used.

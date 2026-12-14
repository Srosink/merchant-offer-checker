# Card offers: setup guide

Free tools for credit card merchant offers. About 10 minutes to set up. For how it fits together, see [CONTEXT.md](CONTEXT.md).

## 1. Tracker page
Open your Card offers tracker (link in [_ref/links.md](_ref/links.md)) on your computer and iPhone. On iPhone: Share > Add to Home Screen.
The first time you tap "Read offers", allow it to use Claude (that's what reads the pasted text).

## 2. Chrome extension (computer)
Install once:
1. Download this repo: green **Code** button > **Download ZIP**, then unzip it.
2. In Chrome, open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the folder `01_add-offers/extension` inside the unzipped repo.
4. Pin "Card offers helper" from the puzzle-piece menu.

Weekly (the extension pops up a reminder Sundays at 10 AM, and so does Google Calendar):
1. Make sure you're signed in to each bank in Chrome.
2. Click the extension > **Weekly run: all banks** > **Start**. It opens each bank's offers page in a new window, adds every offer slowly, and closes it.
3. Click **Copy all for tracker**, open the tracker, tap **Paste offers**, **Read offers**, **Save checked**. One paste covers every bank.

If a bank row says it landed on the wrong page, open the right offers page yourself, click the extension, pick the bank, and click **Save this tab as its offers page**. "Signed out" means sign in and run again.

Amex's terms ban automated tools, so it could restrict your account if it notices. The extension skips Amex if it ran in the last 6 days. Other browsers: use the bookmarklet in [01_add-offers/bookmarklet.txt](01_add-offers/bookmarklet.txt) as a bookmark URL instead.

## 3. "Offers here" on iPhone
1. Open the Offers here page (link in [_ref/links.md](_ref/links.md)) in Safari and allow location.
2. Share > Add to Home Screen.
3. In the tracker, tap "Send store list to Offers here" once after each weekly paste, so places with offers are highlighted.

In a store: tap Offers here, tap the place you're at, and the tracker opens showing its offers.
If location is blocked: Settings > Privacy & Security > Location Services > Safari Websites > While Using.

## 4. Pop-up alerts when you arrive (optional)
For stores you visit often: Reminders > New Reminder ("Chase: $10 back at Starbucks") > (i) > Location > the store's address > Arriving. Delete it once used.

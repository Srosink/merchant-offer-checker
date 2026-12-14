# 01_add-offers/CONTEXT.md: adding offers on the computer

Two tools do the same job. The Chrome extension is the main one; the bookmarklet is the fallback for other browsers.

## Inputs
- `01_add-offers/extension/`: Chrome extension "Card offers helper" (Manifest V3). Edit here.
  - `banks.js`: each bank's offers page address and the tracker link. The owner can override an address from the popup ("Save this tab as its offers page").
  - `adder.js`: the clicking logic (`ADD` and `NOT` rules), injected into the bank tab.
  - `sweep.html` / `sweep.js`: the weekly run page. `popup.*`: toolbar popup. `background.js`: Sunday 10 AM reminder notification.
- `01_add-offers/add-all-offers.js`: bookmarklet source. Keep its `ADD`/`NOT` rules in step with `extension/adder.js`.
- `_ref/bank-buttons.md`, `_ref/privacy-rules.md` (rules 1, 4, 5).

## Process
1. Edit the extension files. The owner reloads it at `chrome://extensions` (the circular arrow on its card).
2. For the bookmarklet: edit `add-all-offers.js`, then run `node _tools/build-bookmarklet.mjs`.

## Output
- Weekly run: every enabled bank's offers added; page text saved in the extension; "Copy all for tracker" puts all banks on the clipboard as `### BANK: <name>` sections that `02_track` reads in one paste.
- `01_add-offers/bookmarklet.txt`: generated, never hand-edit.

## Check
- `node --check --input-type=module < FILE` passes for each extension `.js`; `manifest.json` parses.
- On a real run, each bank row shows "Clicked N add buttons" or a clear reason. Record results in `_ref/bank-buttons.md`.
- Amex is skipped if it ran less than 6 days ago unless the owner ticks the override.

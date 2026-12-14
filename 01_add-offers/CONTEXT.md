# 01_add-offers/CONTEXT.md: the add-all bookmark

## Inputs
- `01_add-offers/add-all-offers.js`: readable source, the one place to edit.
- `_ref/bank-buttons.md`: what each bank's add button says.
- `_ref/privacy-rules.md`: rules 1, 4 and 5 apply here.

## Process
1. Edit `add-all-offers.js` (matching rules are `ADD` and `NOT`; Amex switch is `SKIP_AMEX`).
2. Run `node _tools/build-bookmarklet.mjs` from the repo root.

## Output
- `01_add-offers/bookmarklet.txt`: generated, never hand-edit. The owner pastes it as a bookmark URL.

## Check
- The build command exits without error.
- On a real offers page: the box reports a click count above 0 and the bank shows offers as added. Record the result in `_ref/bank-buttons.md`.

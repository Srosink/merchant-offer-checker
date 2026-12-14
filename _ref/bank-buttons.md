# bank-buttons.md: add-button wording per bank

Status line: untested on live bank pages as of 2026-12-14. Update a row after the first real run.

| Bank | Offers page | Button text matched | Tested |
|---|---|---|---|
| Amex | Amex Offers | "Add to Card" | no |
| Chase | Chase Offers | "Add offer", "+" | no |
| Citi | Merchant Offers | "Enroll" | no |
| Bank of America | BankAmeriDeals | "Add deal", "Add to card" | no |
| Wells Fargo | Wells Fargo Deals | "Activate" | no |
| US Bank | Real-Time Deals | "Add", "Add offer" | no |

Offers page addresses live in `01_add-offers/extension/banks.js` (unverified as of 2026-12-14; the owner can override per bank from the popup). The matching rules live in `01_add-offers/extension/adder.js` and `01_add-offers/add-all-offers.js` (`ADD` and `NOT`).

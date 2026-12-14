# offer-schema.md: one offer record

Used by `02_track/tracker.html` (stored) and matched by name in `docs/index.html`.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Hash of bank + merchant + deal, so the same offer pasted twice is one record |
| `merchant` | string | Store name as the bank shows it |
| `deal` | string | Short, e.g. "Spend $50, get $10 back" |
| `bank` | string | One of: Amex, Chase, Citi, Bank of America, Wells Fargo, US Bank, Capital One, Other |
| `card` | string | Card name, may be empty |
| `expires` | `YYYY-MM-DD` or "" | Records past this date are deleted on open |
| `status` | `added` or `used` | |
| `addedOn` / `usedOn` | `YYYY-MM-DD` | |

Place matching: lowercase, `&`→`and`, strip non-letters/digits; match if either name contains the other, or (tracker only) the first words match and are over 3 letters.

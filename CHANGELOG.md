# Changelog

## 1.2.0

- Some checks are stricter in this version. Input that was silently misread now throws an error or is reported as invalid. Details are in the next six points.
- Amounts must be plain numbers. `buildUpiIntentUri` read `"1,249.50"` as 1.00 and `"100abc"` as 100.00. Both now throw. Amounts that would be written as `0.00`, and amounts too large to keep exact, throw too.
- `parseUpiIntentUri` no longer reads `am=1,249` as 1. The amount is left undefined, as it already was for other text that is not a number.
- `isValidUpiIntentUri` returns `false` when an amount is negative or not a number.
- A link that has the same standard field twice, such as two `pa` values, is refused. The last one used to win.
- Only `upi://pay` links are accepted. `upi://payment?...` used to pass.
- A UPI ID with the Kelvin sign (U+212A), which looks like a K, is invalid. It used to pass as a plain `k`.
- Corrected handles from NPCI's lists of live apps (https://www.npci.org.in/product/upi/all-members, read on 2026-12-30): `@ibl` is ICICI Bank, `@ikwik` is HDFC Bank, `@paytm` is YES Bank, `@abfspay` is Bajaj Finserv with Axis Bank, `@pingpay` is Samsung Pay, `@tapicici` is Tata Neu, and `@fam` is FamApp by Trio with no partner bank.
- Added 133 handles from the same lists, such as `@ptyes`, `@yapl`, `@yescred` and `@naviaxis`. No handle was removed.
- Broken percent-encoding, unpaired surrogates and a currency that is not a string no longer cause a raw `URIError` or `TypeError`. A blank currency becomes `INR`.
- `validateUpiId` no longer crashes on an object that cannot be turned into text.
- `getUpiProvider` returns `undefined` for text with more than one `@`. Handle lookups ignore spaces before the `@`.
- README: corrected the handle rules, the order of fields in the sample link, and the claim that every handle is approved by NPCI. The homepage is now https://upi-validator.vijaymisal.tech.

## 1.1.5

- README: npm downloads badge, default badge style; License and Support are the last sections.

## 1.1.4

- Set the npm `author` field to Vijay Misal (https://github.com/vjymisal0).

## 1.1.1

- Fixed TypeScript types for CommonJS consumers: `require` now resolves `dist/index.d.cts` instead of the ESM declarations ("masquerading as ESM" under `node16`/`nodenext`).
- Exposed `./package.json` in the exports map.

## 1.1.0

- Raised the minimum supported Node.js version to 20 (Node 16 and 18 are end-of-life).
- Upgraded dev tooling (Vitest 5, TypeScript 5.9, tsup 8.5) and resolved all audit advisories.
- CI now tests on Node 22 and 24 and smoke-tests the packed package on Node 20.

## 1.0.2

- Expanded API documentation and documented limitations.

## 1.0.0

- Documented package metadata and release baseline.

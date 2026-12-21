# KICKDROP

A 5-screen mocked shopping flow for a fictional sneaker store, built for the Quickeee Software Development Intern engineering assignment.

**Live:** (https://kickdrop-seven.vercel.app/) 

**Flow:** Product listing → Bag → Coupons → Checkout → Success

## Screenshots

### Desktop

| Screen | Preview |
|---|---|
| Listing — hero | [<img src="./screenshots/desktop-1-listing-hero.png" alt="KICKDROP hero on desktop" width="240">](./screenshots/desktop-1-listing-hero.png) |
| Listing — product grid | [<img src="./screenshots/desktop-2-listing-grid.png" alt="KICKDROP product grid on desktop" width="240">](./screenshots/desktop-2-listing-grid.png) |
| Listing — size popup | [<img src="./screenshots/desktop-3-listing-size-popup.png" alt="KICKDROP size popup on desktop" width="240">](./screenshots/desktop-3-listing-size-popup.png) |
| Bag | [<img src="./screenshots/desktop-4-bag.png" alt="KICKDROP bag on desktop" width="240">](./screenshots/desktop-4-bag.png) |
| Coupons | [<img src="./screenshots/desktop-5-coupons.png" alt="KICKDROP coupons on desktop" width="240">](./screenshots/desktop-5-coupons.png) |
| Checkout | [<img src="./screenshots/desktop-6-checkout.png" alt="KICKDROP checkout on desktop" width="240">](./screenshots/desktop-6-checkout.png) |
| Success | [<img src="./screenshots/desktop-7-success.png" alt="KICKDROP order success on desktop" width="240">](./screenshots/desktop-7-success.png) |

### Mobile

| Screen | Preview |
|---|---|
| Listing — hero | [<img src="./screenshots/mobile-1-listing-hero.png" alt="KICKDROP hero on mobile" width="160">](./screenshots/mobile-1-listing-hero.png) |
| Listing — product grid | [<img src="./screenshots/mobile-2-listing-grid.png" alt="KICKDROP product grid on mobile" width="160">](./screenshots/mobile-2-listing-grid.png) |
| Listing — size popup | [<img src="./screenshots/mobile-3-listing-size-popup.png" alt="KICKDROP size popup on mobile" width="160">](./screenshots/mobile-3-listing-size-popup.png) |
| Bag | [<img src="./screenshots/mobile-4-bag.png" alt="KICKDROP bag on mobile" width="160">](./screenshots/mobile-4-bag.png) |
| Coupons | [<img src="./screenshots/mobile-5-coupons.png" alt="KICKDROP coupons on mobile" width="160">](./screenshots/mobile-5-coupons.png) |
| Checkout | [<img src="./screenshots/mobile-6-checkout.png" alt="KICKDROP checkout on mobile" width="160">](./screenshots/mobile-6-checkout.png) |
| Success | [<img src="./screenshots/mobile-7-success.png" alt="KICKDROP order success on mobile" width="160">](./screenshots/mobile-7-success.png) |

## Run it

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests (Node's built-in test runner)
npm run build    # production build
```

## Stack

React + Vite, React Router, plain CSS, localStorage. No backend; everything is mocked. No UI or animation libraries.

## How it works

- **One source of truth for money.** Every total comes from a single pure function, `calculateTotals(items, coupon)`. No component does its own price maths, so the bag, coupons, checkout and success screens always agree.
- **Rules.** Free delivery when the subtotal after product discounts is strictly above ₹999, otherwise ₹49. Coupon minimums use the same subtotal (before coupon and delivery). One coupon at a time; percentage coupons are capped; expired coupons show as unavailable with a reason.
- **Coupon safety.** If the bag changes and the applied coupon no longer qualifies, it is removed and the user is told why.
- **Bag state.** A reducer with variant-aware lines (same shoe in a different size is a separate line) persisted to localStorage. Only ids, variants and quantities are stored, never prices, so saved bags cannot go stale. Corrupt or outdated saved data falls back safely.
- **Payments are fully mocked.** Card details live only in component state and are never stored. The order record keeps a safe label only (for example `Card ending 4242`). UPI ID `fail@upi` simulates a failed payment with a retry. Cash on delivery is only offered under ₹5,000. Double-clicking Pay is blocked.
- **Accessibility.** Labelled inputs, visible focus, keyboard-operable dialogs with focus trapping, live regions for bag and error updates, 44px tap targets, and reduced-motion support.

## Try these

- Pay with `test@upi` for success, `fail@upi` for the failure path.
- Card `4242 4242 4242 4242` (Visa), any future expiry, any 3-digit CVV.
- Add the GRAIL 01 (₹12,499) to see Cash on delivery become unavailable.
- Coupon codes: `KICK100`, `SOLE10`, `DROP200`, `DROP15`, `BIG500`; `OLDDROP` is expired on purpose.

## Tech and tools

Product images are AI-generated (Gemini) and compressed to WebP. The app was built with AI assistance (Codex/Claude); I reviewed the code and can explain it.

## Project structure

```text
src/data        product and coupon data
src/utils       totals, coupon validation, payment validators (all unit tested)
src/state       bag reducer, storage, context
src/components  UI components
src/pages       the five screens
src/styles      design tokens and global styles
```

## Thought process

### Design direction and decisions

**Direction.** KICKDROP is a dark, editorial sneaker store with one acid-lime accent. I wanted it to feel like a limited-drop site rather than a generic shop template: oversized type, a slowly rotating orbit ring around the hero shoe, a marquee strip, rounded grey image panels so the product photos pop on the dark page. The checkout is deliberately calmer, with fewer effects and more spacing, because that screen has to earn trust.

**Key decisions.**

- Money logic first, UI second. I wrote and unit-tested `calculateTotals` and the coupon rules before building any screen, so the totals cannot drift between pages.
- The ₹999 free-delivery check and the coupon minimums both use the subtotal after product discounts and before the coupon. I picked one definition and applied it everywhere.
- Saved bags store only ids, variants and quantities, and prices are looked up each time, so a data change never leaves stale prices in someone’s bag.
- Payment fields stay in component state only. The order record has a masked label, never card data.
- Decoration is CSS only, with reduced-motion fallbacks. No animation libraries, so there is nothing in the code I cannot explain.

**Trade-offs.**

- I built every must-have first and skipped most nice-to-haves (search, wishlist, skeleton loaders, undo, receipt download) to keep the core polished.
- Product images are AI-generated, so there are no licensing questions, but they are not real photography.
- No real address service or payment gateway, as the brief asks. Saved addresses are fake demo data.

**With more time.**

- Search and wishlist, undo after remove, and a downloadable receipt.
- Component and end-to-end tests for the screens (so far the pure logic is the tested part).
- Image swipe on product cards and an expanded checkout error-copy review.
- A fuller accessibility audit with a real screen reader.

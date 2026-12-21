# KICKDROP: thought process

## Design direction

I wanted KICKDROP to feel like a limited-drop sneaker site, not a generic shop template. It's dark and editorial, with one acid-lime accent, oversized headline type, a slow-rotating orbit ring around the hero shoe, a marquee strip, and rounded grey panels so the product photos stand out on the dark page. The checkout is deliberately calmer, with fewer effects and more spacing, because that is the screen that has to earn trust. All decoration is CSS only, and it respects reduced-motion settings.

## Key decisions

- **Money logic first, UI second.** I wrote and unit-tested one function, calculateTotals, plus the coupon rules before building any screen. Every screen reads from it, so totals can't drift between the bag, coupons, checkout and success.
- **One definition of "subtotal".** Free delivery (strictly above ₹999) and coupon minimums both use the subtotal after product discounts and before the coupon, applied the same way everywhere.
- **Coupons re-validate.** If the bag changes and the applied coupon no longer qualifies, it is removed and the user is told why.
- **Bag stores ids, not prices.** Saved bags hold only product id, size, colour and quantity, so a data change never leaves stale prices in someone's bag. Corrupt saved data falls back to an empty bag.
- **Payment data stays out of storage.** Card fields live only in component state. The order record keeps a masked label such as "Card ending 4242".
- **No libraries for effects.** Animations are plain CSS, so there is nothing in the code I can't explain.

## Problems I hit and fixed

- The size picker first rendered inside the page flow instead of floating over it, so I moved it into a portal with its own overlay.
- A helper I added for size labels was used without being imported, which made Pay hang on "Processing". I found it from the console error, fixed the import, and made the pay flow unable to hang: any unexpected error now shows a retry message.
- Some product photos had off-white backdrops that showed as rectangles against the image panel. I adjusted those images so they blend in.

## Trade-offs

- I finished every must-have first and skipped most nice-to-haves (search, wishlist, skeleton loaders, undo, receipt download) to keep the core polished.
- Product images are AI-generated and compressed, so there are no licensing questions, but they are not real photography.
- Payments, addresses and orders are fully mocked, as the brief asks.
- The pure logic (totals, coupons, payment validators, bag reducer) has unit tests. The screens themselves are tested by hand.

## With more time

- Search, wishlist, undo after remove, and a downloadable receipt.
- Component and end-to-end tests for the screens.
- Image swipe on product cards, plus a full accessibility audit with a real screen reader.
- Real product photography and a delivery slot picker.

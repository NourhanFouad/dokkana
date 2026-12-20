# دُكّانة (Dokkana)

A phone-first grocery delivery web app in Egyptian Arabic (RTL): browse a catalogue, fill a cart, pick a delivery slot, check out, and track the order — plus a branch admin screen for orders, stock and prices.

Built as a self-contained static site: plain HTML, CSS and JavaScript, no build step, no backend, no dependencies. All state (cart, orders, address, stock and price edits) lives in `localStorage`, so it runs anywhere a static file is served — including GitHub Pages.

**Live:** https://nourhanfouad.github.io/dokkana/

## What it does

**Storefront**

- 68 grocery products across 8 categories (produce, dairy, bakery, meat, drinks, pantry, cleaning, personal care) with Egyptian names, units and EGP prices.
- Search across names, units and descriptions, plus category browsing and a best-sellers rail.
- Product pages with description, stock, and related items.
- Cart with quantity steppers, stock limits, a promo code field (`WELCOME20` 20% off up to 50 EGP, `FRESH10` 10 EGP off an order containing produce), delivery fee (15 EGP, free over 250 EGP) and a 50 EGP minimum order.
- Delivery slots: express (30–45 minutes) or a scheduled two-hour window today or tomorrow.
- Checkout with a saved address, payment method, and an order confirmation with a number and ETA.
- Order tracking by status (received → packing → with the courier → delivered), and one-tap re-order.
- Cart, orders and address persist across reloads.

**Admin (`#/admin`)**

- Today's order count, revenue and out-of-stock count.
- Orders list with the customer, items, total, slot and status; buttons advance an order through its statuses or cancel it. The customer's tracking page picks the change up.
- Inventory table: edit each product's price and stock, or switch it off to hide it from the storefront. Out-of-stock products show as sold out and cannot be added.

## Structure

```
index.html   markup shell
app.css      design system and screens
data.js      categories, 68 products, promos, fees
app.js       state, views, router
photos.jpg   product photography sprite (8 × 9 tiles of 480 px)
```

## Notes and limits

- Demo data only: prices, stock and orders are illustrative, not a real shop.
- No backend: orders and stock live in the browser that placed them, so the admin screen sees the orders made on the same device. A production version needs a server, accounts and payments.
- Payment is cash on delivery; wallet and card are marked "coming soon" rather than faked.
- Product photography is AI-generated studio imagery (one image per product, packed into `photos.jpg` as an 8×9 sprite), not scraped from any shop.
- Typeface: IBM Plex Sans Arabic (SIL Open Font License), loaded from Google Fonts with a system fallback.

## Licence

MIT — see [LICENSE](LICENSE).

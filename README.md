# Fish Aquarium Restaurant — Digital Menu

A responsive, static restaurant menu website with category filters, search, a client-side cart and WhatsApp order enquiry. No database or Google Sheets is used.

## Run locally

You can open `index.html` directly, or run a local server from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Before publishing

1. Replace the temporary WhatsApp/contact number `9398770547` in `index.html` and `app.js` with the restaurant owner's confirmed number.
2. Replace the placeholder email if an email address is later displayed/needed (currently not displayed).
3. Confirm the full street address and correct Google Maps pin.
4. Confirm whether the restaurant is open daily and whether it has a weekly closing day. The supplied brief listed Monday–Sunday as weekly holidays, which needs clarification; this prototype labels it as pending.
5. Add actual restaurant/interior/food photographs. The hero currently uses a remote stock food image for visual demonstration.
6. Confirm all menu names, prices, categories and availability with the owner before launch. The provided menu prices are displayed as supplied; availability is not represented as guaranteed.

## Menu data

The full menu is in `app.js` in the `menu` array. Each entry has an ID, name, price, category and dietary label. Edit this array to update the menu.

## Notes

- Orders are not saved by this website. The selected item list is composed into a WhatsApp message.
- The customer must press Send in WhatsApp.
- The restaurant owner confirms item availability and final amount.
- No payment, delivery tracking, owner login, admin panel or database is included.

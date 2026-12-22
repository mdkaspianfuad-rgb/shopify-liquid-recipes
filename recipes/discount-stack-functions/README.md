# Discount Stack: BOGO, Order Percent Off and Free Shipping

These three Discount Functions run together in one cart. The first gives the cheapest item in a collection free when the cart has 2 or more lines from it. Two units on one line do not count as 2. The second gives 10% off the order over a minimum subtotal. It skips when the line discounts are already worth 10% or more of the subtotal. The third gives free shipping when the cart total reaches 75.00. They use the per type Product, Order and Shipping Discount Function APIs at version 2026-04. Shopify now marks those APIs as deprecated in favor of the single Discount Function API.

## Install

1. Run `shopify app init` to make a custom app for the store.
2. Run `shopify app generate extension` three times. Make a product discount, an order discount and a shipping discount extension in TypeScript.
3. Copy the files from each folder in `extensions/` into the matching extension. The BOGO folder also holds its `shopify.extension.toml`.
4. Replace the collection ID in `extensions/bogo-discount/src/run.graphql` with the ID of your BOGO collection.
5. Change `DISCOUNT_PERCENT`, `MIN_SUBTOTAL` and `SHIPPING_THRESHOLD` if your offer is different.
6. Run `shopify app deploy`.
7. In the admin, create one automatic discount for each Function.
8. Set the combination rules on both sides of each discount. If only one side allows the combination, the discounts do not stack.
9. Test logged in, logged out, with a discount code added, and in a second currency.
10. Place a test order with the Bogus Gateway. Make sure the order shows each discount and the totals match.

Full walkthrough: [Stacking Shopify Discounts in 2026: Functions Code](https://kaspianfuad.com/blog/shopify-discount-functions-stacking-2026/)

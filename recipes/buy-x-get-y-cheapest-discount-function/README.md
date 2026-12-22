# Buy X Get Y Cheapest Item Discount Function

This Discount Function gives 50% off one unit of the cheapest reward product when the cart holds at least 2 trigger products. Trigger and reward products are set with product tags, so no product IDs are in the code. Lines with the same price are sorted by line ID as a second key. This stops the discount from moving between lines on each cart refresh. It replaces a Buy 2 get 1 Line Item Script.

## Install

1. Run `shopify app init` to make a custom app for the store.
2. Run `shopify app generate extension` and pick the Discount Function template in JavaScript.
3. Copy the two files in `extensions/bxgy-discount/src/` into the src folder of your new extension.
4. Tag the trigger products with `bxgy-x` and the reward products with `bxgy-y`.
5. Change `TRIGGER_QTY`, the percent or the message in the handler if your offer is different.
6. Save a test input JSON and run `shopify app function run` to check the output.
7. Run `shopify app deploy` in a low traffic window.
8. In the admin, go to Discounts, Create discount, App, and select the Function. Set the dates and turn on the combination with shipping discounts.

Full walkthrough: [Shopify Scripts to Functions: Migration Map and 5 Real Examples](https://kaspianfuad.com/blog/shopify-scripts-deprecation-june-2026-migration/)

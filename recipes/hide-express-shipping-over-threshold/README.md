# Hide Express Shipping Over a Threshold

This Delivery Customization Function hides every shipping option with "express" or "priority" in its title when the cart subtotal reaches a threshold. The threshold comes from a shop metafield, so the merchant can change it without a new deploy. If the metafield is empty, the Function uses 150.00. It replaces a Shipping Script for tiered free shipping. Delivery Customization Functions need Shopify Plus.

## Install

1. Run `shopify app init` to make a custom app for the store.
2. Run `shopify app generate extension` and pick the Delivery Customization template in JavaScript.
3. Copy the two files in `extensions/hide-express-shipping/src/` into the src folder of your new extension.
4. In the admin, go to Settings, Custom data, Shop. Add the metafield `shipping.free_threshold` as single line text with the value `150.00`.
5. Make sure the rate you want to keep already exists in the shipping profile. This Function can hide rates but it cannot create them.
6. Save a test input JSON and run `shopify app function run` to check the output.
7. Run `shopify app deploy` in a low traffic window.
8. In the admin, go to Settings, Shipping and delivery, Customizations, and add the Function.

Full walkthrough: [Shopify Scripts to Functions: Migration Map and 5 Real Examples](https://kaspianfuad.com/blog/shopify-scripts-deprecation-june-2026-migration/)

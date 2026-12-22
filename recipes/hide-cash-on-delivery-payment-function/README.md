# Hide Cash on Delivery Payment Function

This Payment Customization Function hides Cash on Delivery when the shipping country is not the home country. It also hides it when any product in the cart has the `fragile` tag. Before the buyer enters an address, the country is null, and the Function treats that as domestic. It replaces a payment gateway Script. Payment Customization Functions need Shopify Plus.

## Install

1. Run `shopify app init` to make a custom app for the store.
2. Run `shopify app generate extension` and pick the Payment Customization template in JavaScript.
3. Copy the two files in `extensions/hide-cod/src/` into the src folder of your new extension.
4. Set `COD` to the exact name of your Cash on Delivery method. Set `DOMESTIC` to your home country code.
5. Tag the fragile products with `fragile`.
6. Save a test input JSON and run `shopify app function run` to check the output.
7. Run `shopify app deploy` in a low traffic window. Deploy this Function last, because an error here can hide payment methods at checkout.
8. In the admin, go to Settings, Payments, Customizations, Add customization, and select the Function.
9. Test the checkout with a domestic address and then with a foreign address. Cash on Delivery must show only for the domestic address with no fragile product.

Full walkthrough: [Shopify Scripts to Functions: Migration Map and 5 Real Examples](https://kaspianfuad.com/blog/shopify-scripts-deprecation-june-2026-migration/)

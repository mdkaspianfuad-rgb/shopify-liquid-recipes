# Wholesale Tag Discount Function

This Discount Function gives 20% off every product line when the logged-in customer has the `wholesale` tag. The tag check runs in the input query with `hasAnyTag`, so the handler only reads true or false. The discount shows as its own discount line, and the line price stays the same. It replaces a Line Item Script that changed line prices for wholesale customers.

## Install

1. Run `shopify app init` to make a custom app for the store.
2. Run `shopify app generate extension` and pick the Discount Function template in JavaScript.
3. Copy the two files in `extensions/wholesale-discount/src/` into the src folder of your new extension.
4. Change the tag in the query or the percent and message in the handler if your store needs other values.
5. Save a test input JSON and run `shopify app function run` to check the output.
6. Run `shopify app deploy` in a low traffic window.
7. In the admin, go to Discounts, Create discount, App, and select the Function.
8. Set the combination rules on the discount. A new Function discount does not combine with other discounts until you set this.
9. Require login for wholesale accounts. A guest checkout has no customer, so the discount does not apply.

Full walkthrough: [Shopify Scripts to Functions: Migration Map and 5 Real Examples](https://kaspianfuad.com/blog/shopify-scripts-deprecation-june-2026-migration/)

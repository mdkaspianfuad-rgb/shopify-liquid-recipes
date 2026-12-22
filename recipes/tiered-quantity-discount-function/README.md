# Tiered Quantity Discount Function

A Shopify Discount Function that gives a kit discount by cart quantity. Three units get 10% off, five units get 15% off, and seven or more get 20% off. It runs on Shopify servers and works on every plan. It replaces a paid bundle app. Two cart snippets show the saving and a hint to reach the next tier. A GraphQL mutation lets the discount stack with your promo codes.

## Install

1. Install the Shopify CLI and scaffold the extension with `shopify app generate extension --type=product_discount --name=tiered-kit-discount`.
2. Replace the generated `src/run.graphql` and `src/run.ts` with the files in `extensions/tiered-kit-discount/src/`.
3. Keep the `TIERS` array ordered from high to low. If you reverse it, a 7 unit cart gets only 10% off.
4. Run `shopify app build` and then `shopify app deploy`.
5. In the admin, go to Discounts and create an automatic discount from the Tiered Kit Discount function.
6. Run `admin/enable-combines-with.graphql` with your discount ID. Without this step, the discount does not stack with any code discount.
7. Copy the two files in `snippets/` into your theme. Render them in the cart drawer above the subtotal.
8. Test in an incognito window with 5 units and your promo code. Both discounts must apply.
9. Place a test order with the Bogus Gateway and confirm both discounts in the order timeline.

Full walkthrough: [Building a Tiered Bundle Discount With Shopify Functions](https://kaspianfuad.com/blog/shopify-tiered-bundle-discount-function/)

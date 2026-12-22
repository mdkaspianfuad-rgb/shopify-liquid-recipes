# Bundle Builder Section

A native bundle builder for a product page or landing page, with no app. The merchant picks a collection and adds discount tiers as blocks, such as "Buy 2 save 10%". The shopper sets a quantity on each product card. The section shows the discounted total and a progress bar to the next tier. Then it adds all the items to the cart in one `/cart/add.js` call. The section schema and the `update` method follow the description in the post. The post shows the rest of the code.

## Install

1. Duplicate your live theme in Online Store > Themes. Do not edit the published theme.
2. Add `sections/bundle-builder.liquid`, `snippets/bundle-product-card.liquid` and `assets/bundle-builder.js` to the duplicate theme.
3. Open Customize, add the "Bundle builder" section and select the bundle collection.
4. Add one "Discount tier" block for each tier. Set the minimum quantity and the discount percent.
5. Set up the real discount in Shopify. The total on the page is for display only.
6. Use an automatic discount in Discounts, or a Discount Function that reads the `_bundle` line item property.
7. Connect the cart drawer. On Dawn, replace the `cart:updated` event with `publish(PUB_SUB_EVENTS.cartUpdate, { source: 'bundle-builder' })`.
8. On other themes, find the hook that the cart drawer script listens for and use it.
9. Run Lighthouse on the page before and after the change. Then publish the duplicate theme.

Full walkthrough: [Shopify Bundle Builder, No App: 38% RPV Lift](https://kaspianfuad.com/blog/shopify-bundle-builder-without-app/)

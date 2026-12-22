# High Variant Selector Fix (Past 250 Variants)

Shopify products can hold up to 2,048 variants, but `product.variants` in Liquid returns only the first 250. A selector built from that loop silently hides every variant after number 250. This recipe has a debug snippet that finds affected products. It also has a variant selector that renders the first 250 in Liquid and then loads the full list from `/products/{handle}.js`. It needs no app, no metaobject and no Storefront API token. It works on every plan.

## Install

1. Copy `snippets/debug-variant-cap.liquid` into your theme and render it from `main-product.liquid`.
2. Load your products and look for `[variant-cap]` warnings in the browser console. Each warning marks a product over the cap.
3. Copy `snippets/variant-select-hydrate.liquid` into `snippets/` and `assets/variant-hydrate.js` into `assets/`.
4. On the affected product template, render `variant-select-hydrate` in place of the theme variant selector.
5. Add variants number 251, 500, 1,000 and the last variant to a test cart. Confirm that each one adds.
6. Remove the debug snippet when the audit is done.

Full walkthrough: [Shopify's Hidden 250-Variant Liquid Cap (And the Fix)](https://kaspianfuad.com/blog/shopify-250-variant-liquid-cap-fix/)

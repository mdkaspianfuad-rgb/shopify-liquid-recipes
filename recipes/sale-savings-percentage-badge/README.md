# Sale Badge With Savings Percentage

This snippet replaces the generic Sale badge on a product card with the real discount, for example `-42%`. It hides the badge when the discount is under 10 percent. The math runs in Liquid on the server, so it needs no app and no JavaScript. The second snippet also shows the amount saved through the `money` filter, which suits high ticket products.

## Install

1. Work on a duplicate theme first.
2. Copy `snippets/sale-badge.liquid` and `snippets/sale-badge-amount.liquid` into the `snippets/` folder of your theme.
3. Open your product card snippet. On Dawn it is `snippets/card-product.liquid`. On Impulse it is `snippets/product-grid-item.liquid`. On Focal it is `snippets/product-card.liquid`.
4. Find the existing Sale badge block that checks `compare_at_price > price`.
5. Replace that block with `{% render 'sale-badge', product: card_product %}`. On Impulse and Focal, pass `product` in place of `card_product`.
6. If your average order value is above 400 dollars, render `sale-badge-amount` instead, so the badge also shows the amount saved.
7. To change the minimum discount, edit the `10` in the `savings_pct >= 10` check.
8. The snippets use the Dawn badge classes. On Impulse or Focal, change the span classes in the snippets to match the badge classes of your theme.
9. Hard refresh a sale collection and check that at least three cards show a real percent.
10. Inspect one badge and confirm that it is in the server HTML. Run Lighthouse on mobile before and after the change.

Full walkthrough: [Shopify Sale Badge: Replace 'Sale' with Save 30% (Liquid)](https://kaspianfuad.com/blog/shopify-sale-badge-savings-percentage/)

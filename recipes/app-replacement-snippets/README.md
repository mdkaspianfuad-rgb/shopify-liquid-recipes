# App Replacement Liquid Snippets

Eight small Liquid snippets that replace common paid frontend apps. They render on the server and add little or no JavaScript. Prices go through the `money` filter, so they work in every store currency. Each file is a standalone snippet that you render where you need it.

## Snippets

- `trust-badges.liquid`: an inline SVG trust strip for the product form.
- `size-chart.liquid`: a size guide in a native `<dialog>`, read from a JSON metafield.
- `product-tabs.liquid`: Description and Shipping tabs with a very small script.
- `free-shipping-bar.liquid`: a progress bar to the free shipping threshold for the cart drawer.
- `stock-indicator.liquid`: an honest low stock message that shows only when stock is really low.
- `recently-viewed.liquid`: recently viewed products from `localStorage` and the product JSON endpoint.
- `cart-upsell.liquid`: a cart upsell driven by an `upsell:` product tag.
- `table-of-contents.liquid`: a table of contents built from the H2 headings of a blog article.

## Install

1. Copy the snippet files you need into the `snippets/` folder of your theme.
2. Render the trust badges below the Add to Cart button with `{% render 'trust-badges' %}`.
3. For the size chart, create a JSON product metafield `custom.size_chart` with a `headers` array and a `rows` array. Then render `size-chart` on the product page.
4. Render `product-tabs` on the product page. Edit the shipping text to match your policy.
5. Render `free-shipping-bar` in the cart drawer. Set `threshold` in cents to match your free shipping rate.
6. Render the stock indicator with `{% render 'stock-indicator', variant: product.selected_or_first_available_variant %}`.
7. Render `recently-viewed` on the product template only.
8. Tag a product with `upsell:other-handle` and render `cart-upsell` in the cart.
9. Render the table of contents in the article template with `{% render 'table-of-contents', content: article.content %}`.
10. Test each snippet on a duplicate theme before you remove the app it replaces. Keep the app disabled for 7 days as a rollback path.

Full walkthrough: [15 Copy-Paste Liquid Snippets to Replace Shopify Apps (Save $100-300/mo)](https://kaspianfuad.com/blog/shopify-liquid-snippets-replace-apps/)

# Guarded Metafield Snippets: Size Chart and Star Rating

These two snippets read product metafields with the `.value` accessor. Each one checks the parent metafield with `!= blank` first. A product without the metafield then renders nothing, and no empty table can cause a layout shift on mobile. `size-chart.liquid` renders a table from a JSON metafield. `star-rating.liquid` prints the average rating and the review count.

## Install

1. In the admin, go to Settings, Custom data, Products.
2. Add the metafield `custom.size_chart` with the JSON type. Fill it with a list of rows, for example `[{"size": "S", "bust": "32"}, {"size": "M", "bust": "34"}]`.
3. For the rating, add `reviews.rating` as a decimal number and `reviews.count` as an integer.
4. Copy the files in `snippets/` into the `snippets/` folder of your theme.
5. Render each snippet on the product template and pass the product. The `render` tag does not share the parent scope.
   `{% render 'size-chart', product: product %}`
   `{% render 'star-rating', product: product %}`
6. Check three products: one with the metafield filled, one without it, and one with a partial value. The chart must show only on the first one.

Full walkthrough: [Shopify .value Accessor: How Metafields Render in Liquid](https://kaspianfuad.com/blog/shopify-product-metafields-custom-value-accessor/)

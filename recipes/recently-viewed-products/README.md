# Recently Viewed Products Section

This section shows a row of the products a shopper viewed before, with no app. On a product page it saves the product to localStorage. The title, URL, image and price are stored at view time. The price goes through the `money` filter, so the row needs no network request and no currency logic. The row stays hidden until there is history to show.

## Install

1. Duplicate your live theme. Do not edit the published theme.
2. In the code editor of the duplicate theme, add a new section named `sections/recently-viewed.liquid` and paste the file.
3. Open the theme editor, go to a product template, click Add section and choose Recently viewed. The section must be on the product template, because that placement records the views.
4. Put the section below the fold, under the description or above the footer.
5. Optional: add the same section to the cart page or the homepage. There it only shows the stored list.

Full walkthrough: [Shopify Recently Viewed Products Without an App (Copy-Paste)](https://kaspianfuad.com/blog/shopify-recently-viewed-products-without-app/)

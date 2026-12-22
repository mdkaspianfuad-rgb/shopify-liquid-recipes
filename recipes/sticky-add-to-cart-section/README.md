# Sticky Add to Cart Section

A sticky add to cart bar for product pages. It shows when the main add to cart button scrolls out of view and hides when it comes back. It updates the price when the shopper picks another variant.

## Install

1. Duplicate your live theme in Online Store > Themes. Do not edit the published theme.
2. Open the code editor on the duplicate theme and go to the `sections/` folder.
3. Add a new section named `sections/sticky-add-to-cart.liquid`. Paste the full file, with the styles, the markup, the script and the schema.
4. Open Customize, add the section to a page and set its options.
5. Add the section to the product template. The schema limits it to product templates.
6. Make sure your variant picker fires a change event on the hidden variant input. If not, call the same price update from the theme variant callback.
7. Test the section at desktop, tablet and mobile widths.
8. Publish the duplicate theme after you see zero console errors.

Full walkthrough: [10 Shopify Custom Liquid Code Examples That Replace Apps (2026)](https://kaspianfuad.com/blog/shopify-custom-liquid-section-examples/)

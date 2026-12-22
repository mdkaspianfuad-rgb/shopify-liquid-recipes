# Color Swatches Without an App

This recipe adds color swatches to a Shopify theme with no app and no extra JavaScript. It reads the native swatch data that Shopify stores on each option value. It adds an accessible radio picker for themes without native swatches. It also adds color chips under each product card on collection pages, which Shopify does not do by default.

## Install

1. Upload `snippets/color-swatch-picker.liquid`, `snippets/card-swatches.liquid` and `snippets/swatch-hex.liquid` to your theme.
2. Upload `assets/component-swatches.css` and load it with `{{ 'component-swatches.css' | asset_url | stylesheet_tag }}`.
3. Change `'Color'` in both swatch snippets to the exact name of your option. Some stores use "Colour".
4. On the product page, edit your existing color option markup into the shape of `color-swatch-picker.liquid`. Do not add a second picker next to the native one.
5. On Dawn, keep the radio `name` as the option name and position. Add a `form` attribute that points at the product form. Keep the inputs inside `<variant-selects>`.
6. In your product card snippet, add `{% render 'card-swatches', product: product %}` below the title or price.
   The CSS file does not style the card chips. Give `.card-swatch` a width, a height and a border radius in your theme CSS, or the chips do not show.
7. If a store has no native swatch colors, replace the `#ccc` fallback in either snippet with `{% render 'swatch-hex', name: value %}`. Add your own color names to the map in `swatch-hex.liquid`.
8. Test with the keyboard. A focus ring must move from chip to chip, and a screen reader must say "Color, radio group".

Full walkthrough: [Shopify Color Swatches Without an App (Copy-Paste Code)](https://kaspianfuad.com/blog/shopify-color-swatches-without-app/)

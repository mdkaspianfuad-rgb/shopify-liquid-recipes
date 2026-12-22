# Font Swap Without Layout Shift

This recipe self-hosts a brand font on the Shopify CDN and removes the layout shift that `font-display: swap` causes. The `size-adjust`, `ascent-override` and `descent-override` values make the fallback font take the same space as the brand font. When the brand font arrives, the text does not move. A preload tag starts the font download early.

## Install

1. Upload your font file in woff2 format to the theme `assets` folder. Subset it to the characters your store uses if you can.
2. Run your font through Fontaine or Capsize against Arial or system-ui. Copy the `size-adjust`, `ascent-override` and `descent-override` values into `snippets/font-overrides.liquid`.
3. Change `BrandFont` and `brandfont-regular.woff2` in both snippets to your font name and file name.
4. Upload `snippets/font-overrides.liquid` and `snippets/font-preload.liquid` to your theme.
5. In `layout/theme.liquid`, add `{% render 'font-overrides' %}` inside the `{% style %}` block, after the theme font declarations. Do not edit the font output that the theme generates.
6. Add `{% render 'font-preload' %}` inside `<head>`. Preload one or two font files only.
7. If you do not have the override values yet, set `font-display: optional` and remove the three override lines. The brand font can then fail to show on slow connections, but the layout does not shift.
8. Run Lighthouse on mobile with Slow 4G and 4x CPU throttle. The layout shift from the font must be below 0.01.

Full walkthrough: [Shopify Font Loading: Kill FOIT and FOUT Without the CLS Tax (2026)](https://kaspianfuad.com/blog/shopify-font-loading-cls-foit-fout/)

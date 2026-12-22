# Custom Liquid CTA click tracker

This section shows one call to action button. Each click pushes a `kf_cta_click` event to the `dataLayer`. The script reads the settings from a JSON block, so merchant text with quotes does not break it. When the merchant edits the section in the theme editor, the script removes the old click handler and attaches a new one. Thus one click always sends one event.

The post gives the script. This file adds only the markup and the settings that the script needs.

## Install

1. Copy `sections/cta-click-tracker.liquid` into the `sections` folder of a duplicate theme.
2. In the theme editor, add the "CTA click tracker" section to a template.
3. Set the button text, the button link and the tracking ID.
4. Open the storefront and DevTools. Click the button and look for the `kf_cta_click` push in `window.dataLayer`.
5. In the theme editor, move the section to a new position and save.
6. Click the button again. Make sure that one click sends one event.
7. Type `Bob's "Best" Sale` into the button text setting and save. Make sure that the page shows no SyntaxError.

Full walkthrough: [Script Tags in Shopify Custom Liquid Sections: 4 Working Patterns](https://kaspianfuad.com/blog/shopify-custom-liquid-section-script-tags/)

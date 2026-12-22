# Sub-1s LCP Hero Image and Critical CSS

These three snippets make the hero image paint first on a Liquid theme. The first snippet inlines the critical CSS and loads the full stylesheet without a render block. The second snippet renders the hero image with `fetchpriority="high"`, a tight `srcset` and fixed dimensions. The third snippet preloads the same image in the head, so the browser starts the download before it parses the body.

## Install

1. Make a `snippets/critical-css.liquid` file with only the above-fold rules: header, hero, primary CTA, font-face declarations and the layout grid. Target about 12KB.
2. Get these rules from a Lighthouse run on a product page and the home page, or generate them with PenthouseJS. Commit the output as a static snippet.
3. Upload `snippets/critical-css-loader.liquid`. Change `theme.css` to the name of your main stylesheet.
4. In `layout/theme.liquid`, replace the main stylesheet link with `{% render 'critical-css-loader' %}`.
5. Upload `snippets/hero-image.liquid` and `snippets/hero-preload.liquid`.
6. Keep the hero image in a theme setting, for example `settings.hero_image`. The layout cannot read section settings, and both snippets must get the same image.
7. In the hero section, put `{% render 'hero-image', image: settings.hero_image %}` early in the markup, not inside a JS-hydrated component.
8. In the head of `layout/theme.liquid`, add `{% render 'hero-preload', image: settings.hero_image %}`.
9. Keep the `width` and `height` attributes on the image. They reserve layout space and prevent CLS. Change `height` to match the ratio of your hero image.
10. Keep the preload `imagesrcset` and `imagesizes` the same as the image `srcset` and `sizes`. A mismatch downloads a second file and wastes the preload.
11. Run Lighthouse mobile with Slow 4G and 4x CPU throttle. In the network panel, confirm that the preload URL matches the image `src` that loads.
12. Check the field LCP in PageSpeed Insights at 7, 14 and 28 days after the deploy.

Full walkthrough: [Shopify Sub-1s LCP: 3 Hugo-Style Tricks Liquid Themes Can Steal (2026)](https://kaspianfuad.com/blog/shopify-sub-1s-lcp-liquid-tricks/)

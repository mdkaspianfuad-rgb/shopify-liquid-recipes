# Deferred App Script Loaders

These two snippets stop app scripts from competing with the first customer tap. The Klaviyo loader waits for the page load event and then loads the onsite script in idle time. The Yotpo loader waits until the review area is 300px from the viewport. Both keep the app working and remove its cost from the first paint. Do not use this pattern for consent banners, A/B test scripts or geo redirects, because these must run before the page renders.

## Install

1. Remove the original Klaviyo or Yotpo script tag from your theme first, so the script does not load two times. If the app loads through an app embed, turn off that embed.
2. Upload `snippets/klaviyo-deferred.liquid` and `snippets/yotpo-deferred.liquid` to your theme.
3. Add a text setting with the id `klaviyo_id` and one with the id `yotpo_app_key` to `config/settings_schema.json`, or replace the Liquid tags with your own IDs.
4. Add `{% render 'klaviyo-deferred' %}` to `layout/theme.liquid`, just before `</body>`.
5. Give the element that holds the Yotpo reviews the class `yotpo-reviews-slot`, then add `{% render 'yotpo-deferred' %}` on the product template.
6. Test add to cart, variant change and search after the change. Then record a DevTools Performance trace with 4x CPU throttle and confirm the long tasks are shorter.

Full walkthrough: [Shopify Third-Party Script Defer: 7 Apps That Tank INP (And the Fix Per App)](https://kaspianfuad.com/blog/shopify-third-party-script-defer-inp/)

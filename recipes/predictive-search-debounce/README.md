# Debounced Predictive Search

A predictive search input handler that keeps INP low. It waits 150ms after the last keystroke, then sends one request to `/search/suggest.json`. An `AbortController` cancels a request that is out of date. The results go into the page in one DOM update with a `DocumentFragment`. In the case study, keystroke INP went from 180ms to 18ms.

## Install

1. Duplicate your live theme in Online Store > Themes. Do not edit the published theme.
2. Add `assets/predictive-search-debounce.js` to the duplicate theme.
3. Add the `data-predictive-search-input` attribute to your search input.
4. Add an empty element with the class `search-suggestions` where the results must show.
5. Load the script in `layout/theme.liquid` with `<script src="{{ 'predictive-search-debounce.js' | asset_url }}" defer></script>`.
6. If your theme already has predictive search, such as `assets/predictive-search.js` on Dawn, use one handler only.
7. Record a DevTools Performance trace with 4x CPU throttle while you type. Make sure no long task is over 200ms.
8. Publish the duplicate theme. Then check p75 INP in CrUX after 28 days.

Full walkthrough: [Shopify INP Fix: 612ms to 178ms (Real Store Case Study)](https://kaspianfuad.com/blog/shopify-inp-fix-real-store-case-study/)

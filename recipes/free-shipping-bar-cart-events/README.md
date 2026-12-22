# Free Shipping Bar with Live Cart Updates

This section shows how much more a shopper must spend to get free shipping. Liquid renders the first state on the server, so the bar is correct before any JavaScript runs and causes no layout shift. A small script listens to the cart event of the theme and updates the bar when the cart drawer changes the cart. It does not poll `/cart.js` on a timer.

## Install

1. Duplicate your live theme. Do not edit the published theme.
2. Add `sections/free-shipping-bar.liquid`, `assets/free-shipping-bar.js` and `assets/free-shipping-bar.css` to the duplicate theme.
3. Merge these two keys into the `locales/en.default.json` of your theme, under `sections`. The file in this folder holds only these keys. Do not replace your theme file with it.

   ```json
   "free_shipping_bar": {
     "qualified": "You qualify for free shipping.",
     "remaining_html": "Spend {{ amount }} more for free shipping."
   }
   ```

4. Place the section above the header in `layout/theme.liquid` for a sticky bar, or inside `cart-drawer.liquid` for a drawer-only bar.
5. Set the threshold in the theme editor. Write it in the base currency of the store, for example 75.
6. Search `theme.js` for `dispatchEvent` to find the cart event name of your theme. The script listens to `cart-update` (Dawn) and `cart:updated` (Horizon). If your theme uses a different name, change the listener.
7. If you need a different threshold per market, read it from a shop money metafield in place of the setting.
8. Test the bar in an incognito window, in the cart drawer, and in a non-base Markets currency.

Full walkthrough: [Free Shipping Progress Bar in Liquid (No App, Markets-Safe)](https://kaspianfuad.com/blog/free-shipping-progress-bar-liquid-no-app/)

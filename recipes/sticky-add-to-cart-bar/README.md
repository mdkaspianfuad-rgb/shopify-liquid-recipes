# Sticky Add to Cart Bar for Mobile

A bottom bar for mobile product pages. It slides up when the main Add to Cart button scrolls out of view. The bar shows the product title, the live price and one buy button. It uses an IntersectionObserver, not a scroll listener. It moves with `transform`, so it adds no layout shift. The sticky button clicks the real theme button, so your cart drawer or AJAX cart still works. A GA4 event fires on each sticky click if `gtag` is on the page.

## Install

1. Copy `snippets/sticky-atc-bar.liquid` into the `snippets/` folder of your theme.
2. Copy `assets/sticky-atc.css` and `assets/sticky-atc.js` into the `assets/` folder.
3. In `sections/main-product.liquid`, add `{% render 'sticky-atc-bar', product: product %}`.
4. If your theme does not use `[name="add"]` on the main button, change the selector in `sticky-atc.js`.
5. To keep the price in sync after a variant change, watch the theme price element or subscribe to the theme `variant:change` event.
6. If an email bar or popup sits at the bottom of the screen, offset the sticky bar or remove the popup on product pages.
7. Load a product page on a real phone and scroll past the main button. The bar must slide up within 300ms.
8. Tap the sticky button and make sure the cart gets the correct variant.

Full walkthrough: [Shopify Sticky Add to Cart Button: Copy-Paste Code (No App)](https://kaspianfuad.com/blog/shopify-sticky-add-to-cart-mobile/)

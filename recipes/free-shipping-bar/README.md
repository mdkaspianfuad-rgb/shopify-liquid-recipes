# Free Shipping Progress Bar

This snippet shows how much more a customer must spend to get free shipping. It renders on the server from the cart total, so it needs no app. The amount left goes through the `money` filter, so it uses the store currency format.

## Install

1. Upload `snippets/free-shipping-bar.liquid` to your theme.
2. Set `threshold` at the top of the snippet. Write it in cents, not dollars. For example, 7500 means 75.00.
3. Add `{% render 'free-shipping-bar' %}` to your cart drawer and your cart page.
4. Style the bar in your theme CSS. Give `.shipping-bar__fill` a height and a background color, or the fill does not show.

Full walkthrough: [Shopify Liquid Best Practices 2026: 8 Audit Fails I Find in 100+ Stores](https://kaspianfuad.com/blog/shopify-liquid-development-guide/)

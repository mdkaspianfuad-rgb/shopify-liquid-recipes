# Delivery Date Estimate

This snippet shows a specific estimated delivery date on the product page, for example "Estimated delivery: May 18". A real date reads as more concrete than a vague range of business days. It adds processing days and shipping days to the current date in Liquid. It also shows a free shipping note when the cart total is over the threshold.

## Install

1. Work on a duplicate theme first.
2. Copy `snippets/product-shipping-estimate.liquid` into the `snippets/` folder of your theme.
3. Set `processing` and `ship` at the top of the snippet to match your fulfillment timeline in days.
4. Set the free shipping threshold in the `cart.total_price >= 7500` check. Write it in cents, so 7500 means 75.00.
5. Add `{% render 'product-shipping-estimate' %}` to your product template below the Add to Cart button.
6. Preview a product page and check that the date is the correct number of days from today.

Full walkthrough: [Reduce Shopify Checkout Abandonment: 12 Data-Backed Fixes](https://kaspianfuad.com/blog/reduce-shopify-checkout-abandonment/)

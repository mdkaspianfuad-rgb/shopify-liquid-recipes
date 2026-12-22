# Server-Rendered Selling Plan Picker

This snippet renders subscription options on the server from Shopify's native `selling_plan_allocations` object. It works with Loop, Skio and Recharge. The customer sees the options at first paint, and the app widget does not need to load before the page responds to a tap. Each price goes through the `money` filter.

## Install

1. Upload `snippets/selling-plan-options.liquid` to your theme.
2. Add `{% render 'selling-plan-options', product: product %}` inside your product form, so the `selling_plan` radio is sent with the add to cart request.
3. Let the subscription app widget load only for its extra logic, such as the frequency picker and savings copy. Defer that part behind an IntersectionObserver.
4. Test add to cart with a plan selected and confirm the cart line shows the selling plan.

Full walkthrough: [Shopify Third-Party Script Defer: 7 Apps That Tank INP (And the Fix Per App)](https://kaspianfuad.com/blog/shopify-third-party-script-defer-inp/)

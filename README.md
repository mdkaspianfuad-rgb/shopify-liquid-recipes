# shopify-liquid-recipes

Copy-and-paste Shopify code from my blog at [kaspianfuad.com](https://kaspianfuad.com/blog/): sections, snippets, speed fixes, structured data and Shopify Functions. Each folder has the files in their theme paths, install steps, and a link to the full walkthrough.

43 recipes. No apps, no paid libraries.

## Sections you can add in the theme editor

| Recipe | What it does |
|---|---|
| [Image Hero Section](recipes/image-hero-section/) | A native Liquid hero section with a responsive background image, a heading and a call to action link. |
| [Before and After Slider](recipes/before-after-slider/) | A draggable before and after image slider. |
| [Countdown Timer Bar Section](recipes/countdown-timer-bar/) | A theme section that shows a countdown bar to a real deadline, such as a sale end or a launch. |
| [Promo Banner with a Real Countdown](recipes/promo-banner-countdown/) | A promo banner with a countdown to a real deadline. |
| [FAQ Accordion with FAQPage Markup](recipes/faq-accordion-jsonld/) | An accessible FAQ accordion with no libraries. |
| [Multi-Column Content](recipes/multi-column-content/) | A landing page block with an image, rich text and an optional button in each column. |
| [Product Comparison Table](recipes/product-comparison-table/) | A side by side comparison table for product tiers or bundles. |
| [Tag Filtered Collection Grid](recipes/tag-filtered-collection-grid/) | A product grid with tag filter pills. |
| [Team Grid](recipes/team-grid/) | A team grid for an About page with a round photo, name, role and bio for each person. |
| [Testimonial Carousel](recipes/testimonial-carousel/) | A carousel of customer quotes with stars, autoplay and dot navigation. |
| [Trust Feature Grid](recipes/trust-feature-grid/) | A grid of trust items, such as free shipping, returns, secure checkout and support. |
| [Recently Viewed Products Section](recipes/recently-viewed-products/) | This section shows a row of the products a shopper viewed before, with no app. |
| [Bundle Builder Section](recipes/bundle-builder-section/) | A native bundle builder for a product page or landing page, with no app. |
| [Sticky Add to Cart Section](recipes/sticky-add-to-cart-section/) | A sticky add to cart bar for product pages. |
| [Custom Liquid CTA Click Tracker](recipes/cta-click-tracker/) | A call to action button that sends each click to the dataLayer once, also after theme editor reloads. |

## Conversion snippets

| Recipe | What it does |
|---|---|
| [App Replacement Liquid Snippets](recipes/app-replacement-snippets/) | Eight small Liquid snippets that replace common paid frontend apps. |
| [Free Shipping Progress Bar](recipes/free-shipping-bar/) | This snippet shows how much more a customer must spend to get free shipping. |
| [Free Shipping Bar with Live Cart Updates](recipes/free-shipping-bar-cart-events/) | This section shows how much more a shopper must spend to get free shipping. |
| [Sale Badge With Savings Percentage](recipes/sale-savings-percentage-badge/) | This snippet replaces the generic Sale badge on a product card with the real discount, for example `-42%`. |
| [Delivery Date Estimate](recipes/delivery-date-estimate/) | This snippet shows a specific estimated delivery date on the product page, for example "Estimated delivery: May 18". |
| [Size Chart From a Metaobject in an Accessible Modal](recipes/size-chart-metaobject-modal/) | This snippet shows a size chart in a modal on the product page, with no app. |
| [Sticky Add to Cart Bar for Mobile](recipes/sticky-add-to-cart-bar/) | A bottom bar for mobile product pages. |
| [Color Swatches Without an App](recipes/color-swatches/) | This recipe adds color swatches to a Shopify theme with no app and no extra JavaScript. |
| [Guarded Metafield Snippets: Size Chart and Star Rating](recipes/guarded-metafield-snippets/) | These two snippets read product metafields with the `.value` accessor. |
| [Metaobject Brand Directory](recipes/metaobject-brand-directory/) | A brand directory that reads one metaobject entry per brand. |
| [Server-Rendered Selling Plan Picker](recipes/selling-plan-picker/) | This snippet renders subscription options on the server from Shopify's native `selling_plan_allocations` object. |
| [High Variant Selector Fix (Past 250 Variants)](recipes/high-variant-selector-hydration/) | Shopify products can hold up to 2,048 variants, but `product.variants` in Liquid returns only the first 250. |

## Speed and Core Web Vitals

| Recipe | What it does |
|---|---|
| [Sub-1s LCP Hero Image and Critical CSS](recipes/lcp-hero-image-preload/) | These three snippets make the hero image paint first on a Liquid theme. |
| [Deferred App Script Loaders](recipes/deferred-app-scripts/) | These two snippets stop app scripts from competing with the first customer tap. |
| [Chat Widget Facade](recipes/chat-widget-facade/) | This snippet shows a light button in place of the live chat widget. |
| [Font Swap Without Layout Shift](recipes/font-swap-overrides/) | This recipe self-hosts a brand font on the Shopify CDN and removes the layout shift that `font-display: swap` causes. |
| [Debounced Predictive Search](recipes/predictive-search-debounce/) | A predictive search input handler that keeps INP low. |

## SEO, structured data and crawlers

| Recipe | What it does |
|---|---|
| [BlogPosting Schema for Articles](recipes/article-blogposting-schema/) | This snippet adds BlogPosting JSON-LD to every blog post. |
| [Robots.txt AI Crawler Block](recipes/robots-txt-ai-crawler-block/) | This template keeps every default Shopify robots.txt rule and your sitemap. |
| [Robots.txt Allow Rules for AI Crawlers](recipes/robots-txt-ai-crawler-allow/) | This template keeps every default Shopify robots.txt rule and your sitemap. |

## Shopify Functions and checkout

| Recipe | What it does |
|---|---|
| [Wholesale Tag Discount Function](recipes/wholesale-tag-discount-function/) | This Discount Function gives 20% off every product line when the logged-in customer has the `wholesale` tag. |
| [Buy X Get Y Cheapest Item Discount Function](recipes/buy-x-get-y-cheapest-discount-function/) | This Discount Function gives 50% off one unit of the cheapest reward product when the cart holds at least 2 trigger products. |
| [Discount Stack: BOGO, Order Percent Off and Free Shipping](recipes/discount-stack-functions/) | These three Discount Functions run together in one cart. |
| [Tiered Quantity Discount Function](recipes/tiered-quantity-discount-function/) | A Shopify Discount Function that gives a kit discount by cart quantity. |
| [Hide Express Shipping Over a Threshold](recipes/hide-express-shipping-over-threshold/) | This Delivery Customization Function hides every shipping option with "express" or "priority" in its title when the cart subtotal reaches a threshold. |
| [Hide Cash on Delivery Payment Function](recipes/hide-cash-on-delivery-payment-function/) | This Payment Customization Function hides Cash on Delivery when the shipping country is not the home country. |
| [Checkout Custom Web Pixels for GA4 and Meta](recipes/checkout-custom-web-pixels/) | Two custom Web Pixels that replace old Additional Scripts tracking on any Shopify plan. |

## Audits

| Recipe | What it does |
|---|---|
| [GTIN coverage audit](recipes/gtin-coverage-audit/) | This temporary section counts the product variants that have a barcode. |

## How to use a recipe

1. Open the folder and read its README.
2. Copy each file into the same folder of your theme (for example `sections/` or `snippets/`). Function and pixel folders go into a Shopify app made with Shopify CLI, or into Customer events in the admin.
3. Follow the install steps, then test on a duplicate theme before you publish.

## Notes

- Every Liquid recipe passes Shopify Theme Check. The font recipe expects you to upload your own font file first.
- Prices go through the `money` filter. No `!important` in the CSS.
- Found a bug? Open an issue.

MIT licensed.

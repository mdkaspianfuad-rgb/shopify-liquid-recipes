# Robots.txt Allow Rules for AI Crawlers

This template keeps every default Shopify robots.txt rule and your sitemap. It then adds explicit allow rules for the main search, user fetch and training crawlers. Each crawler can read products, collections, blogs and pages. Cart, checkout, account, admin and search stay blocked. Use it when a custom robots.txt file or a broad block rule has shut these crawlers out.

## Install

1. Duplicate your live theme and do this work on the copy. A robots.txt mistake can remove your store from search results.
2. In the admin, go to Online Store, then Themes, then Edit code on the duplicate theme.
3. Under Templates, add a new template of the type `robots.txt`. This creates `templates/robots.txt.liquid`.
4. Paste the contents of `templates/robots.txt.liquid` from this folder and save.
5. Preview the theme and open `/robots.txt`. Confirm the default Shopify rules, the sitemap line and the new crawler blocks are there.
6. Test each crawler against a top product page with curl, for example `curl -H "User-Agent: OAI-SearchBot" -I https://example.com/products/your-product`.
7. A `200` response means the crawler is allowed. A `403` response means a firewall rule or an app blocks it. A `200` response with a body under 1000 bytes is a soft block page.
8. If a crawler gets a `403`, add its user agent to the allow list in your Cloudflare bot settings. Or remove the store protection app that blocks it.

Full walkthrough: [Shopify Robots.txt for AI Crawlers: Allow GPTBot, ClaudeBot, PerplexityBot in 2026](https://kaspianfuad.com/blog/shopify-robots-txt-ai-crawlers/)

# Robots.txt AI Crawler Block

This template keeps every default Shopify robots.txt rule and your sitemap. It then adds block rules for AI training crawlers. The example blocks GPTBot and Google-Extended. Answer and search crawlers such as OAI-SearchBot and PerplexityBot stay allowed, so the store can still get cited in live AI answers.

## Install

1. Duplicate your live theme and do this work on the copy. A robots.txt mistake can remove your store from search results.
2. In the theme code editor, add a new template of the type `robots.txt`. This creates `templates/robots.txt.liquid`.
3. Paste the contents of `templates/robots.txt.liquid` from this folder.
4. Add one `User-agent` and `Disallow: /` pair for each other training crawler you want out. Examples are CCBot and Bytespider. Use the exact agent names.
5. Preview the theme and open `/robots.txt`. Confirm the default Shopify rules and the sitemap line are still there.
6. Publish the theme only after the file renders correctly.
7. For scrapers that ignore robots.txt, add a firewall rule at the server level, for example a Cloudflare WAF rule.

Full walkthrough: [How to Block AI Crawlers on Your Shopify Store (GPTBot, 2026)](https://kaspianfuad.com/blog/how-to-block-ai-crawlers-shopify/)

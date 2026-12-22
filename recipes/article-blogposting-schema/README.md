# BlogPosting Schema for Articles

This snippet adds BlogPosting JSON-LD to every blog post. It reads the headline, dates, author, image, tags and blog title from the article, so it never goes stale. Every dynamic value goes through the `json` filter, so an apostrophe in a title cannot break the block. A `request.page_type` guard keeps it off all other pages.

## Install

1. Add a new file named `snippets/article-schema-jsonld.liquid` and paste the snippet.
2. Open `sections/article-template.liquid` (or `templates/article.liquid` on vintage themes).
3. Add `{% render 'article-schema-jsonld' %}` anywhere in that file. Position does not matter.
4. Check `layout/theme.liquid` for an existing Organization block. If one exists, reference it by `@id` to avoid a duplicate entity.
5. Optional: link every post to one sitewide Person. Replace the author line with `"author": { "@id": "{{ shop.url }}/#person" }`. Then add the matching Person block once in `layout/theme.liquid`.
6. Test three live posts in the Google Rich Results Test. Use one post with an image, one without, and one with an apostrophe in the title.

Full walkthrough: [Shopify Article Schema in 30 Lines of Liquid](https://kaspianfuad.com/blog/shopify-article-schema-liquid/)

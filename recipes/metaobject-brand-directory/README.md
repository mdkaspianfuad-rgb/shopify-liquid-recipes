# Metaobject Brand Directory

A brand directory that reads one metaobject entry per brand. Each brand shows a logo and a name, and links to its collection. The list stays complete and in a stable order, because it does not depend on `shop.vendors` and product publish state.

## Install

1. In Settings > Custom data, add a metaobject definition with the type `brand`.
2. Add three fields to the definition: `name` (single line text), `logo` (file, image) and `collection` (collection reference).
3. Add one `brand` entry for each brand. Upload the logo and pick the collection.
4. Duplicate your live theme and open the code editor on the duplicate.
5. Add a new snippet named `snippets/brand-directory.liquid` and paste the full file.
6. Render the snippet where you want the list, for example `{% render 'brand-directory' %}` in a page section.
7. Preview the page and confirm that each brand links to the correct collection.

Full walkthrough: [Shopify shop.vendors Limit: There Is No 30 Cap (The Real Story)](https://kaspianfuad.com/blog/shopify-shop-vendors-limit/)

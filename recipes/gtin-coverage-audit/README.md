# GTIN coverage audit

This temporary section counts the product variants that have a barcode. Shopify stores the GTIN in the variant barcode field. The section shows the result as a coverage percentage. Shopping agents and Google use the GTIN to match your product to the same product on other stores.

The section checks the first 250 products in the `all` collection. For a larger catalog, export your products with Matrixify and count the empty `Variant Barcode` cells.

## Install

1. Copy `sections/gtin-coverage-audit.liquid` into the `sections` folder of a duplicate theme.
2. In the theme editor, add the "GTIN coverage audit" section to any page.
3. Open the page and read the coverage line.
4. If the coverage is under 70%, treat it as an emergency.
5. If the coverage is under 95%, plan a fix for the next sprint.
6. If the coverage is above 95%, look for the next blocker in other places.
7. Remove the section when the audit is done.
8. After you import the missing GTINs, add the section again and confirm the new coverage.

Full walkthrough: [Shopify Data Quality for AI Citation: The Complete Audit (2026)](https://kaspianfuad.com/blog/shopify-product-schema-errors-ai-citation/)

# FAQ Accordion with FAQPage Markup

An accessible FAQ accordion with no libraries. One click handler opens and closes each answer and updates the ARIA state. The FAQPage JSON-LD loops over the same blocks, so the markup always matches the answers on the page.

## Install

1. Duplicate your live theme in Online Store > Themes. Do not edit the published theme.
2. Open the code editor on the duplicate theme and go to the `sections/` folder.
3. Add a new section named `sections/faq-accordion.liquid`. Paste the full file, with the styles, the markup, the script and the schema.
4. Open Customize, add the section to a page and set its options.
5. Add one FAQ block for each question. If an answer is longer than about 6 paragraphs, increase the `max-height: 500px` value.
6. Test the section at desktop, tablet and mobile widths.
7. Publish the duplicate theme after you see zero console errors.

Full walkthrough: [10 Shopify Custom Liquid Code Examples That Replace Apps (2026)](https://kaspianfuad.com/blog/shopify-custom-liquid-section-examples/)

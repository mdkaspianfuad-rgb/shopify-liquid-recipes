# Size Chart From a Metaobject in an Accessible Modal

This snippet shows a size chart in a modal on the product page, with no app. The chart lives in a metaobject, so you define it once and attach it to many products. The chart is a real HTML table, so it reflows on mobile and screen readers can read it. The modal follows the WAI-ARIA dialog pattern with a focus trap, Escape to close and focus return.

## Install

1. Work on a duplicate or development theme first. Do not edit the live theme.
2. In the admin, go to Settings, then Custom data, then Metaobjects, then Add definition. Name it `Size chart`.
3. Add three fields: `heading` (single line text), `table` (multi-line text) and `notes` (multi-line text, optional).
4. Go to Settings, then Custom data, then Products, then Add definition. Create a metafield named `Size chart` with namespace and key `custom.size_chart`.
5. Set the metafield type to Metaobject reference and point it at your Size chart definition.
6. Under Content, then Metaobjects, add an entry such as "Unisex tops". Paste your table HTML into the `table` field. Use the template below as a start.
7. Open each product that uses this chart and set its `Size chart` metafield to that entry.
8. Copy `snippets/size-chart.liquid` into the `snippets/` folder of your theme.
9. Add `{% render 'size-chart', product: product %}` to your main product section, next to the variant picker or the Add to Cart button.
10. Open a product with a chart. Check that the button opens the modal, Tab stays inside it, and Escape closes it.

Table template for the `table` field:

```html
<table>
  <thead>
    <tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>Length (in)</th></tr>
  </thead>
  <tbody>
    <tr><td>S</td><td>36 to 38</td><td>28 to 30</td><td>28</td></tr>
    <tr><td>M</td><td>39 to 41</td><td>31 to 33</td><td>29</td></tr>
    <tr><td>L</td><td>42 to 44</td><td>34 to 36</td><td>30</td></tr>
    <tr><td>XL</td><td>45 to 47</td><td>37 to 39</td><td>31</td></tr>
  </tbody>
</table>
```

Full walkthrough: [Shopify Size Chart Without an App (Metaobject + Modal)](https://kaspianfuad.com/blog/shopify-size-chart-without-app/)

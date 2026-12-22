// assets/variant-hydrate.js
(async function hydrateVariants() {
  if (window.__expectedVariants <= window.__renderedVariants) return;

  const select = document.querySelector('[data-variant-select]');
  if (!select) return;

  const res = await fetch(`/products/${window.__productHandle}.js`);
  const product = await res.json();

  select.innerHTML = '';

  for (const v of product.variants) {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.disabled = !v.available;
    opt.textContent = `${v.title} - ${formatMoney(v.price)}`;
    select.appendChild(opt);
  }
})();

// The .js endpoint returns prices in cents, so format them on the client.
function formatMoney(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: window.Shopify.currency.active
  }).format(cents / 100);
}

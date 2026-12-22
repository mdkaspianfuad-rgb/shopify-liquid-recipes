// assets/free-shipping-bar.js
(function () {
  const root = document.querySelector('[data-free-shipping-bar]');
  if (!root) return;
  const fill = root.querySelector('[data-fsb-fill]');
  const message = root.querySelector('[data-fsb-message]');
  const thresholdCents = parseInt(root.dataset.thresholdCents, 10);
  if (!Number.isFinite(thresholdCents) || thresholdCents <= 0) return;

  const formatMoney = (cents) => {
    if (window.Shopify && typeof window.Shopify.formatMoney === 'function') {
      return window.Shopify.formatMoney(cents, window.theme && window.theme.moneyFormat);
    }
    return (cents / 100).toFixed(2);
  };

  const render = (totalCents) => {
    const remaining = Math.max(thresholdCents - totalCents, 0);
    const percent = Math.min((totalCents / thresholdCents) * 100, 100);
    fill.style.width = percent + '%';
    message.textContent = totalCents >= thresholdCents
      ? 'You qualify for free shipping.'
      : `Spend ${formatMoney(remaining)} more for free shipping.`;
  };

  const totalFromEvent = (event) => {
    const detail = (event && event.detail) || {};
    if (typeof detail.cartTotal === 'number') return detail.cartTotal;
    if (detail.cart && typeof detail.cart.total_price === 'number') return detail.cart.total_price;
    return null;
  };

  const handleCartChange = (event) => {
    const cents = totalFromEvent(event);
    if (cents !== null) return render(cents);
    fetch('/cart.js', { headers: { Accept: 'application/json' } })
      .then((r) => r.json()).then((cart) => render(cart.total_price))
      .catch(() => {});
  };

  document.addEventListener('cart:updated', handleCartChange);
  document.addEventListener('cart-update', handleCartChange);
})();

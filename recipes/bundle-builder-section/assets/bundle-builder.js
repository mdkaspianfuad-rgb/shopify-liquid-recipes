class BundleBuilder {
  constructor(section) {
    this.section = section;
    this.items = {};
    this.money = new Intl.NumberFormat(document.documentElement.lang || undefined, {
      style: 'currency',
      currency: section.dataset.currency
    });
    this.tiers = this.parseTiers();
    this.bindEvents();
    this.update();
  }

  parseTiers() {
    return Array.from(this.section.querySelectorAll('[data-tier-qty]'))
      .map(el => ({
        qty: parseInt(el.dataset.tierQty, 10),
        discount: parseInt(el.dataset.tierDiscount, 10)
      }))
      .sort((a, b) => a.qty - b.qty);
  }

  getActiveTier(qty) {
    return [...this.tiers].reverse().find(t => qty >= t.qty) || null;
  }

  // Listeners stay on the section, never on document, to keep INP low.
  bindEvents() {
    this.section.addEventListener('input', e => {
      if (e.target.matches('.bundle-card__qty-input')) this.update();
    });
    const button = this.section.querySelector('.bundle-builder__add');
    if (button) button.addEventListener('click', () => this.addToCart());
  }

  update() {
    let totalQty = 0;
    let subtotal = 0;
    this.items = {};
    this.section.querySelectorAll('.bundle-card').forEach(card => {
      const input = card.querySelector('.bundle-card__qty-input');
      const qty = Math.max(0, parseInt(input.value, 10) || 0);
      if (qty === 0) return;
      this.items[card.dataset.variantId] = { qty };
      totalQty += qty;
      subtotal += qty * parseInt(card.dataset.price, 10);
    });

    // Display only. The real discount comes from Shopify at checkout.
    const tier = this.getActiveTier(totalQty);
    const total = tier ? Math.round(subtotal * (100 - tier.discount) / 100) : subtotal;
    const summary = this.section.querySelector('#bundle-summary');
    if (summary) {
      summary.textContent = totalQty > 0 ? `${totalQty} items: ${this.money.format(total / 100)}` : '';
    }

    const button = this.section.querySelector('.bundle-builder__add');
    if (button) button.disabled = totalQty === 0;
    this.updateProgress(totalQty);
  }

  updateProgress(totalQty) {
    const el = this.section.querySelector('#bundle-progress');
    if (!el) return;
    const next = this.tiers.find(t => t.qty > totalQty);
    if (next) {
      const remaining = next.qty - totalQty;
      el.innerHTML = `<div class="bundle-builder__bar"><div class="bundle-builder__fill"
        style="width:${(totalQty / next.qty) * 100}%"></div></div>
        <p>Add ${remaining} more to save ${next.discount}%</p>`;
    } else {
      el.innerHTML = '';
    }
  }

  async addToCart() {
    const items = Object.entries(this.items).map(([id, d]) => ({
      id: parseInt(id, 10),
      quantity: d.qty,
      properties: { '_bundle': this.section.dataset.sectionId }
    }));
    if (items.length === 0) return;
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    });
    if (!res.ok) return;
    // On Dawn, use publish(PUB_SUB_EVENTS.cartUpdate, { source: 'bundle-builder' }) here.
    document.dispatchEvent(new CustomEvent('cart:updated'));
  }
}

document.querySelectorAll('.bundle-builder').forEach(el => new BundleBuilder(el));

document.addEventListener('shopify:section:load', e => {
  const el = e.target.querySelector('.bundle-builder');
  if (el) new BundleBuilder(el);
});

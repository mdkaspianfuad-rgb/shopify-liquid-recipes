// Custom Web Pixel: Meta Conversions API bridge for Purchase
// Paste in Settings > Customer Events > Add custom pixel

// Your own server endpoint. It holds the Conversions API token, so the token never ships to the browser.
const CAPI_ENDPOINT = "https://example.com/api/meta-capi-purchase";

analytics.subscribe("checkout_completed", (event) => {
  const checkout = event.data.checkout;

  fetch(CAPI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event_name: "Purchase",
      event_time: Math.floor(Date.now() / 1000),
      event_id: checkout.order?.id || event.id,
      action_source: "website",
      user_data: {
        em: checkout.email,
        ph: checkout.phone
      },
      custom_data: {
        currency: checkout.currencyCode,
        value: checkout.totalPrice.amount,
        content_ids: checkout.lineItems.map((i) => i.variant.product.id),
        contents: checkout.lineItems.map((i) => ({
          id: i.variant.product.id,
          quantity: i.quantity,
          item_price: i.variant.price.amount
        }))
      }
    })
  });
});

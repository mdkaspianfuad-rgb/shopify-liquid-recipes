// Custom Web Pixel: GA4 begin_checkout event
// Paste in Settings > Customer Events > Add custom pixel

const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";
const GA4_API_SECRET = "YOUR_API_SECRET";

analytics.subscribe("checkout_started", (event) => {
  const checkout = event.data.checkout;

  // Build GA4 payload from the event, NOT from DOM
  const items = checkout.lineItems.map((item) => ({
    item_id: item.variant.product.id,
    item_name: item.title,
    price: item.variant.price.amount,
    quantity: item.quantity,
    currency: checkout.currencyCode
  }));

  // Send to GA4 via Measurement Protocol
  fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${GA4_MEASUREMENT_ID}&api_secret=${GA4_API_SECRET}`, {
    method: "POST",
    body: JSON.stringify({
      client_id: event.clientId,
      events: [{
        name: "begin_checkout",
        params: {
          currency: checkout.currencyCode,
          value: checkout.totalPrice.amount,
          items: items
        }
      }]
    })
  });
});

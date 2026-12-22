# Checkout Custom Web Pixels for GA4 and Meta

Two custom Web Pixels that replace old Additional Scripts tracking on any Shopify plan. The first sends a GA4 `begin_checkout` event through the Measurement Protocol. The second sends each purchase to your own server endpoint, which forwards it to the Meta Conversions API. Both read all data from the event payload, with no DOM access and no cookies.

## Install

1. Install the native Google and Meta channel apps first. Use a custom pixel only for events those apps do not send, or you count conversions twice.
2. Open Settings > Customer Events and click Add custom pixel.
3. Paste `pixels/ga4-begin-checkout.js`. Set `GA4_MEASUREMENT_ID` and `GA4_API_SECRET` to the values of your GA4 data stream.
4. Add a second custom pixel and paste `pixels/meta-capi-purchase.js`.
5. Set `CAPI_ENDPOINT` to your own endpoint, for example a Cloudflare Worker, a Vercel function or your backend. Keep the Conversions API token on that server, never in the pixel.
6. Save and connect each pixel, then place a test order.

Full walkthrough: [Shopify Additional Scripts Deprecated: The Aug 26 Fix](https://kaspianfuad.com/blog/shopify-checkout-extensibility-non-plus-2026/)

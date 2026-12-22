export function cartDeliveryOptionsTransformRun(input) {
  const operations = [];
  const subtotal = parseFloat(input.cart.cost.subtotalAmount.amount);
  const threshold = parseFloat(input.shop.metafield?.value ?? "150.00");
  if (subtotal < threshold) return { operations };

  for (const group of input.cart.deliveryGroups) {
    for (const option of group.deliveryOptions) {
      const title = (option.title ?? "").toLowerCase();
      if (title.includes("express") || title.includes("priority")) {
        operations.push({ deliveryOptionHide: { deliveryOptionHandle: option.handle } });
      }
    }
  }
  return { operations };
}

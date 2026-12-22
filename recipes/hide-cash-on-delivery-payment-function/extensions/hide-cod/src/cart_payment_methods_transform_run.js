const COD = "Cash on Delivery (COD)";
const DOMESTIC = "US";

export function cartPaymentMethodsTransformRun(input) {
  const country = input.cart.deliveryGroups[0]?.deliveryAddress?.countryCode;
  // Country is null until the buyer enters an address, so treat null as domestic.
  const isDomestic = country == null || country === DOMESTIC;
  const hasFragile = input.cart.lines.some(
    (l) => l.merchandise.__typename === "ProductVariant" && l.merchandise.product.hasAnyTag
  );
  if (isDomestic && !hasFragile) return { operations: [] };

  const cod = input.paymentMethods.find((m) => m.name === COD);
  return { operations: cod ? [{ paymentMethodHide: { paymentMethodId: cod.id } }] : [] };
}

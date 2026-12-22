import { ProductDiscountSelectionStrategy } from "../generated/api";

export function cartLinesDiscountsGenerateRun(input) {
  if (!input.cart.buyerIdentity?.customer?.hasAnyTag) return { operations: [] };
  const targets = input.cart.lines
    .filter((l) => l.merchandise.__typename === "ProductVariant")
    .map((l) => ({ cartLine: { id: l.id } }));
  if (!targets.length) return { operations: [] };
  return {
    operations: [{
      productDiscountsAdd: {
        candidates: [{ targets, value: { percentage: { value: 20 } }, message: "Wholesale 20% off" }],
        selectionStrategy: ProductDiscountSelectionStrategy.First,
      },
    }],
  };
}

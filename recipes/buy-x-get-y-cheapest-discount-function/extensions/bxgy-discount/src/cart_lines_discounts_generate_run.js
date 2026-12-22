import { ProductDiscountSelectionStrategy } from "../generated/api";

const TRIGGER_QTY = 2;

export function cartLinesDiscountsGenerateRun(input) {
  const lines = input.cart.lines.filter((l) => l.merchandise.__typename === "ProductVariant");
  const triggerQty = lines
    .filter((l) => l.merchandise.product.isTrigger)
    .reduce((sum, l) => sum + l.quantity, 0);
  if (triggerQty < TRIGGER_QTY) return { operations: [] };

  // Second sort key on id keeps equal-price lines stable between cart refreshes.
  const cheapest = lines
    .filter((l) => l.merchandise.product.isReward)
    .sort((a, b) => {
      const pa = parseFloat(a.cost.amountPerQuantity.amount);
      const pb = parseFloat(b.cost.amountPerQuantity.amount);
      return pa - pb || a.id.localeCompare(b.id);
    })[0];
  if (!cheapest) return { operations: [] };

  return {
    operations: [{
      productDiscountsAdd: {
        candidates: [{
          targets: [{ cartLine: { id: cheapest.id, quantity: 1 } }],
          value: { percentage: { value: 50 } },
          message: "Buy 2 get 1 50% off",
        }],
        selectionStrategy: ProductDiscountSelectionStrategy.First,
      },
    }],
  };
}

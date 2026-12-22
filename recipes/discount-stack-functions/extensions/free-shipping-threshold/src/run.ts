import type { RunInput, FunctionRunResult } from "../generated/api";

const SHIPPING_THRESHOLD = 75.0;

export function run(input: RunInput): FunctionRunResult {
  const subtotal = parseFloat(
    input.cart.cost.totalAmount.amount
  );

  if (subtotal < SHIPPING_THRESHOLD) {
    return { discounts: [] };
  }

  const targets = input.cart.deliveryGroups.map((group) => ({
    deliveryGroup: { id: group.id },
  }));

  if (targets.length === 0) {
    return { discounts: [] };
  }

  return {
    discounts: [
      {
        targets,
        value: { percentage: { value: "100.0" } },
        message: "Free shipping",
      },
    ],
  };
}

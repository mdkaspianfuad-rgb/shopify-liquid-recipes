import type { RunInput, FunctionRunResult } from "../generated/api";

const DISCOUNT_PERCENT = 10.0;
const MIN_SUBTOTAL = 50.0;

export function run(input: RunInput): FunctionRunResult {
  const subtotal = parseFloat(input.cart.cost.subtotalAmount.amount);

  if (subtotal < MIN_SUBTOTAL) {
    return { discounts: [] };
  }

  // Sum the line discounts that other Functions already applied
  const existingDiscount = input.cart.lines.reduce((sum, line) => {
    const allocations = line.discountAllocations || [];
    const lineTotal = allocations.reduce((s, a) => {
      return s + parseFloat(a.discountedAmount.amount);
    }, 0);
    return sum + lineTotal;
  }, 0);

  // If the line discounts already beat this percent, skip to protect margin
  const bogoEffectivePercent = (existingDiscount / subtotal) * 100;
  if (bogoEffectivePercent >= DISCOUNT_PERCENT) {
    return { discounts: [] };
  }

  return {
    discounts: [
      {
        targets: [{ orderSubtotal: { excludedCartLineIds: [] } }],
        value: { percentage: { value: DISCOUNT_PERCENT.toFixed(1) } },
        message: `${DISCOUNT_PERCENT}% off your order`,
      },
    ],
  };
}

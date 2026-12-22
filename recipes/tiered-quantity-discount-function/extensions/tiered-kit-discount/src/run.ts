// extensions/tiered-kit-discount/src/run.ts
import type { RunInput, FunctionRunResult } from "../generated/api";

// Keep tiers high to low so the FIRST strategy picks the largest tier that qualifies.
const TIERS = [
  { qty: 7, percent: 20 },
  { qty: 5, percent: 15 },
  { qty: 3, percent: 10 },
];

export function run(input: RunInput): FunctionRunResult {
  const totalQty = input.cart.lines.reduce(
    (sum, line) => sum + line.quantity, 0
  );

  const tier = TIERS.find((t) => totalQty >= t.qty);
  if (!tier) return { discounts: [] };

  return {
    discounts: [{
      message: `Kit ${tier.percent}% off`,
      targets: input.cart.lines.map((l) => ({
        productVariant: { id: l.merchandise.id }
      })),
      value: { percentage: { value: tier.percent.toString() } }
    }],
    discountApplicationStrategy: "FIRST"
  };
}

import type {
  RunInput,
  FunctionRunResult,
  Target,
  ProductVariant,
} from "../generated/api";

export function run(input: RunInput): FunctionRunResult {
  const eligibleLines = input.cart.lines.filter((line) => {
    const variant = line.merchandise as ProductVariant;
    return variant.product?.inAnyCollection === true;
  });

  if (eligibleLines.length < 2) {
    return { discounts: [] };
  }

  // Sort by per-unit cost ascending, target the cheapest
  const sorted = [...eligibleLines].sort((a, b) => {
    const aCost = parseFloat(a.cost.amountPerQuantity.amount);
    const bCost = parseFloat(b.cost.amountPerQuantity.amount);
    return aCost - bCost;
  });

  const cheapest = sorted[0];

  const targets: Target[] = [
    {
      cartLine: {
        id: cheapest.id,
        quantity: 1,
      },
    },
  ];

  return {
    discounts: [
      {
        targets,
        value: { percentage: { value: "100.0" } },
        message: "BOGO: cheapest item free",
      },
    ],
    discountApplicationStrategy: "FIRST" as any,
  };
}

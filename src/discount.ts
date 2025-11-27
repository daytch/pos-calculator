import { DiscountInput, DiscountType } from "./models";
import { applyRounding } from "./rounding";
import { RoundingRule } from "./models";

export function applyStackedDiscount(
  subtotal: number,
  discounts: DiscountInput[],
  rounding: RoundingRule = RoundingRule.NONE
) {
  let current = subtotal;
  let totalDiscount = 0;

  for (const d of discounts) {
    let applied = 0;

    if (d.type === DiscountType.PERCENT) {
      applied = (current * d.value) / 100;
    } else {
      applied = d.value;
    }

    applied = applyRounding(applied, rounding);

    if (applied > current) applied = current;

    current -= applied;
    totalDiscount += applied;
  }

  return {
    totalDiscount,
    finalSubtotal: current
  };
}

import { TaxMode } from "./models";
import { applyRounding } from "./rounding";
import { RoundingRule } from "./models";

export function calculateTax(
  base: number,
  taxRate: number,
  mode: TaxMode,
  rounding: RoundingRule = RoundingRule.NONE
) {
  let tax = 0;
  let finalBase = base;

  if (mode === "EXCLUSIVE") {
    tax = applyRounding(base * taxRate, rounding);
  }

  if (mode === "INCLUSIVE") {
    tax = applyRounding(base - base / (1 + taxRate), rounding);
    finalBase = base - tax;
  }

  return {
    tax,
    taxBase: finalBase
  };
}

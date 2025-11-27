import { RoundingRule } from "./models";

export function applyRounding(value: number, rule: RoundingRule) {
  switch (rule) {
    case RoundingRule.CEIL:
      return Math.ceil(value);
    case RoundingRule.FLOOR:
      return Math.floor(value);
    case RoundingRule.BANKER:
      // banker's rounding (even)
      const floor = Math.floor(value);
      const diff = value - floor;
      if (diff < 0.5) return floor;
      if (diff > 0.5) return floor + 1;
      return floor % 2 === 0 ? floor : floor + 1;
    default:
      return Math.round(value);
  }
}

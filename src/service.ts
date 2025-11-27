export function calculateServiceCharge(
  base: number,
  rate: number,
  roundingRule: (v: number) => number = Math.round
) {
  return roundingRule(base * rate);
}

export enum DiscountType {
  PERCENT = "percent",
  NOMINAL = "nominal"
}

export enum RoundingRule {
  NONE = "none",
  CEIL = "ceil",
  FLOOR = "floor",
  BANKER = "banker"
}

export type DiscountInput = {
  type: DiscountType;
  value: number;
};

export type TaxMode = "INCLUSIVE" | "EXCLUSIVE";

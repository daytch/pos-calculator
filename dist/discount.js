"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyStackedDiscount = applyStackedDiscount;
const models_1 = require("./models");
const rounding_1 = require("./rounding");
const models_2 = require("./models");
function applyStackedDiscount(subtotal, discounts, rounding = models_2.RoundingRule.NONE) {
    let current = subtotal;
    let totalDiscount = 0;
    for (const d of discounts) {
        let applied = 0;
        if (d.type === models_1.DiscountType.PERCENT) {
            applied = (current * d.value) / 100;
        }
        else {
            applied = d.value;
        }
        applied = (0, rounding_1.applyRounding)(applied, rounding);
        if (applied > current)
            applied = current;
        current -= applied;
        totalDiscount += applied;
    }
    return {
        totalDiscount,
        finalSubtotal: current
    };
}

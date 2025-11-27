"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyRounding = applyRounding;
const models_1 = require("./models");
function applyRounding(value, rule) {
    switch (rule) {
        case models_1.RoundingRule.CEIL:
            return Math.ceil(value);
        case models_1.RoundingRule.FLOOR:
            return Math.floor(value);
        case models_1.RoundingRule.BANKER:
            // banker's rounding (even)
            const floor = Math.floor(value);
            const diff = value - floor;
            if (diff < 0.5)
                return floor;
            if (diff > 0.5)
                return floor + 1;
            return floor % 2 === 0 ? floor : floor + 1;
        default:
            return Math.round(value);
    }
}

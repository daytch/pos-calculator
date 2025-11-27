"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateServiceCharge = calculateServiceCharge;
function calculateServiceCharge(base, rate, roundingRule = Math.round) {
    return roundingRule(base * rate);
}

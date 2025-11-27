"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTax = calculateTax;
const rounding_1 = require("./rounding");
const models_1 = require("./models");
function calculateTax(base, taxRate, mode, rounding = models_1.RoundingRule.NONE) {
    let tax = 0;
    let finalBase = base;
    if (mode === "EXCLUSIVE") {
        tax = (0, rounding_1.applyRounding)(base * taxRate, rounding);
    }
    if (mode === "INCLUSIVE") {
        tax = (0, rounding_1.applyRounding)(base - base / (1 + taxRate), rounding);
        finalBase = base - tax;
    }
    return {
        tax,
        taxBase: finalBase
    };
}
